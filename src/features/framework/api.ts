// // HTTP ONLY (NO REACT)
// // -> Rules for api.ts
//     //-------------------------
//     // ❌ No JSX
//     // ❌ No hooks
//     // ❌ No state
//     // ✅ Only HTTP
//     // ✅ Uses shared api-client
//     //-------------------------

// // src/features/framework/api.ts

// import { api } from '@/lib/utils/api-client'
// import { Framework, ImportFrameworkPreview } from './types'

// export async function fetchFrameworks(): Promise<Framework[]> {
//   const res = await api.get('/frameworks')
//   return res.data
// }

// export async function importFramework(
//   file: File
// ): Promise<{ questions: ImportFrameworkPreview[] }> {
//   const formData = new FormData()
//   formData.append('file', file)

//   const res = await api.post('/frameworks/import', formData)
//   return res.data.parse_preview
// }