import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { decodeJwtToken } from './src/helpers/decodeJwtToken';
import { routes, TListRoutes } from './src/const/listRoutes';
import { isCheckAccess } from './src/helpers/isCheckAccess';
import { TUserRole } from './src/hooks/useAuth';
import { isCheckExistenceRoute } from './src/helpers/isCheckExistenceRoute';

export function middleware(request: NextRequest) {
    const route = request.nextUrl.pathname as TListRoutes;
    if (isCheckExistenceRoute(route)) {
        const token = request.cookies.get('token');
        let userRole: TUserRole = 'Unauth';
        if (token) {
            const { role } = decodeJwtToken(token.value);
            userRole = role;
        }
        if (!isCheckAccess(route, userRole)) {
            if (userRole === 'Unauth') {
                return NextResponse.redirect(new URL(routes.loginPage, request.url));
            } else {
                return NextResponse.redirect(new URL(routes.forbiddenPage, request.url));
            }
        }
    }
}
