import { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

export default class AuthController {
    // render web
    async index({ view }: HttpContext) {
        return view.render('pages/home')
    }

    // login method
    async login({ auth, request, response }: HttpContext) {
        const { email, password } = request.only(['email', 'password'])
        try {
            const user = await User.verifyCredentials(email, password)
            await auth.use('web').login(user)
            return response.ok({
                success: true,
            })
        } catch {
            return response.badRequest({
                success: false,
            })
        }
    }

    // register method
    async register({ request, response }: HttpContext) {
        const { fullName, email, password } = request.only(['fullName' ,'email', 'password'])
        if (email) return response.badRequest({
            success: false,
            messages: "Tài khoản đã tồn tại",
        })
            try {
            await User.create({
                fullName: fullName,
                email: email,
                password: password,
            })
            return response.ok({
                success: true,
            })
            } catch {
                return response.badRequest({
                    success: false,
                })
            }
        }
    
    // logout method
    async logout({ auth, response }: HttpContext) {
        await auth.use('web').logout()
        return response.ok({
            success: true,
        })
    }
}

