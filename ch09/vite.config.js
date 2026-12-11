import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  server: {
    host: '0.0.0.0', // 같은 네트워크의 다른 PC(학생)도 내 IP로 접속 가능
    port: 3000,
    strictPort: true, // 3000이 사용 중이면 다른 포트로 넘어가지 않고 에러
  },
})
