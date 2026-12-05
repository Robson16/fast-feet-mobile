/**
 * Authentication context.
 *
 * Provides session state and authentication operations to the application.
 * It restores persisted sessions, connects unauthorized API responses to
 * automatic sign-out, and exposes sign-in and sign-out actions.
 */

import { useRouter } from "expo-router";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { api, setUnauthorizedHandler } from "@/services/api";
import {
  getAccessToken,
  removeAccessToken,
  removeRememberedCpf,
  saveAccessToken,
  saveRememberedCpf,
} from "@/services/storage/token-storage";
import {
  AuthenticateRequest,
  AuthenticateResponseDto,
  UserDetailsResponseDto,
  UserResponseDto,
} from "@/types/api";
import { unmaskCpf } from "@/utils/mask-cpf";

/**
 * Parameters accepted by the sign-in operation.
 */
interface SignInParams {
  cpf: string;
  password: string;
  rememberMe: boolean;
}

/**
 * Authentication state and actions available to consumers.
 */
interface AuthContextData {
  user: UserResponseDto | null;
  isAuthenticated: boolean;
  isLoadingSession: boolean;
  signIn: (params: SignInParams) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextData | undefined>(undefined);

/**
 * Properties accepted by the authentication provider.
 */
interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Supplies authentication state and operations to descendant components.
 *
 * Restores the persisted session on mount and registers a global handler for
 * unauthorized API responses.
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const router = useRouter();
  const [user, setUser] = useState<UserResponseDto | null>(null);
  const [isLoadingSession, setIsLoadingSession] = useState(true);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setUser(null);
      router.replace("/login");
    });

    return () => {
      setUnauthorizedHandler(null);
    };
  }, [router]);

  useEffect(() => {
    /**
     * Restores the authenticated user from a previously stored access token.
     */
    async function bootstrapSession() {
      try {
        const storedToken = await getAccessToken();

        if (!storedToken) {
          return;
        }

        const response = await api.get<UserDetailsResponseDto>("/profile");
        setUser(response.data.user);
      } catch {
        await removeAccessToken();
        setUser(null);
      } finally {
        setIsLoadingSession(false);
      }
    }

    bootstrapSession();
  }, []);

  /**
   * Authenticates a user and, optionally, remembers the CPF digits.
   *
   * Removes the stored access token if loading the user profile fails.
   */
  const signIn = useCallback(
    async ({ cpf, password, rememberMe }: SignInParams) => {
      const cleanCpf = unmaskCpf(cpf);

      const authResponse = await api.post<AuthenticateResponseDto>("/auth", {
        cpf: cleanCpf,
        password,
      } satisfies AuthenticateRequest);

      await saveAccessToken(authResponse.data.access_token);

      try {
        const profileResponse =
          await api.get<UserDetailsResponseDto>("/profile");

        if (rememberMe) {
          await saveRememberedCpf(cleanCpf);
        } else {
          await removeRememberedCpf();
        }

        setUser(profileResponse.data.user);
        router.replace("/(app)");
      } catch (error) {
        await removeAccessToken();
        throw error;
      }
    },
    [router],
  );

  /**
   * Signs out the current user and redirects to the login route.
   */
  const signOut = useCallback(async () => {
    await removeAccessToken();
    setUser(null);
    router.replace("/login");
  }, [router]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isLoadingSession,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Returns the authentication context for the current component.
 *
 * Throws an error when used outside an AuthProvider.
 */
export function useAuth(): AuthContextData {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }

  return context;
}
