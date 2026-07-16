import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from '@/presentation/context/AuthContext';
import { ThemeProvider } from '@/presentation/context/ThemeContext';
import { AppRouter } from '@/presentation/router/AppRouter';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <AppRouter />
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
