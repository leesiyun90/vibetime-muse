module.exports = {
  apps: [
    {
      name: 'webapp',
      script: 'npx',
      args: 'wrangler pages dev dist --ip 0.0.0.0 --port 3000',
      cwd: '/home/user/webapp',
      env: {
        NODE_ENV: 'development',
        PORT: 3000
      },
      // ====== 항상 켜놓기 위한 설정 ======
      watch: false,
      instances: 1,
      exec_mode: 'fork',
      // 죽으면 무한 재시작
      autorestart: true,
      max_restarts: 999999,
      // 빠른 재시도 (1초 후)
      restart_delay: 1000,
      // 메모리 폭주 시 자동 재시작
      max_memory_restart: '500M',
      // 로그 (디버깅용, 너무 커지지 않게 출력만)
      out_file: '/home/user/.pm2/logs/webapp-out.log',
      error_file: '/home/user/.pm2/logs/webapp-error.log',
      merge_logs: true,
      time: true
    }
  ]
}
