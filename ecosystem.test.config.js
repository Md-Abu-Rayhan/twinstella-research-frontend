module.exports = {
  apps: [
    {
      name: "stellarox-test",
      script: "npm",
      args: "start",
      cwd: "/var/www/stellarox-test",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "production",
        PORT: 3006,
      },
    },
  ],
};
