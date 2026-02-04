// // Rules for hooks.ts

// // ✅ Uses React Query
// // ✅ Uses API functions
// // ✅ No JSX
// // ✅ Reusable across components

// // Hooks are business workflows, not UI.

// // src/features/framework/hooks.ts

// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
// import { fetchFrameworks, importFramework } from './api'

// export function useFrameworks() {
//   return useQuery({
//     queryKey: ['frameworks'],
//     queryFn: fetchFrameworks
//   })
// }

// export function useImportFramework() {
//   const queryClient = useQueryClient()

//   return useMutation({
//     mutationFn: importFramework,
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['frameworks'] })
//     }
//   })
// }