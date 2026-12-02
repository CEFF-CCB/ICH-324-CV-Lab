import { createInterface } from 'node:readline/promises'
import { stdin as input, stdout as output } from 'node:process'
import { spawnSync } from 'node:child_process'

const rl = createInterface({ input, output })

try {
  const token = (await rl.question('Jeton de déploiement Azure Static Web Apps : ')).trim()
  if (!token) {
    console.error('Jeton manquant. Déploiement annulé.')
    process.exit(1)
  }

  const envInput = (await rl.question('Environnement (staging/production) [staging] : ')).trim().toLowerCase()
  const env = envInput === 'production' ? 'production' : 'staging'

  const build = spawnSync('npm', ['run', 'build'], { stdio: 'inherit', shell: true })
  if (build.status !== 0) {
    process.exit(build.status ?? 1)
  }

  const deploy = spawnSync(
    'npx',
    ['--yes', '@azure/static-web-apps-cli', 'deploy', './dist', '--env', env, '--deployment-token', token],
    { stdio: 'inherit', shell: true }
  )

  process.exit(deploy.status ?? 0)
} finally {
  rl.close()
}
