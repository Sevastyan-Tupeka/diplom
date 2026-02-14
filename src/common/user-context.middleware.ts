import { NextFunction, Request, Response } from 'express';

export interface RequestWithUser extends Request {
  user?: {
    id: string | null;
    role: 'user' | 'admin';
  };
}

export function UserContextMiddleware(
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) {
  const userId = req.headers['x-user-id'] as string | undefined;
  const userRole = (req.headers['x-user-role'] as string | undefined) || 'user';

  req.user = {
    id: userId ?? null,
    role: userRole === 'admin' ? 'admin' : 'user',
  };

  next();
}
