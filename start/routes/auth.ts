const AuthController = () => import('#controllers/authController')
import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'

router
  .group(() => {
    router.get('/', [AuthController, 'index']).as('index').use(middleware.optional())
    router.post('/login', [AuthController, 'login']).as('login')
    router.post('/register', [AuthController, 'register']).as('register')
    router.post('/logout', [AuthController, 'logout']).as('logout')
  })
  .as('auth')
  .prefix('auth')

