module.exports = {
  apps: [
    {
      name: 'alterera-api',
      script: 'dist/main.js',
      cwd: '/var/www/alterera/monorepo/apps/api',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      env: {
        NODE_ENV: 'production',
      },
      env_file: '/var/www/alterera/monorepo/apps/api/.env',
    },
  ],
};
