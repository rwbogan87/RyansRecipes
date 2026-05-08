import { Request, Response, NextFunction } from 'express';
import { supabase } from '../config';

/**
 * Authentication middleware using Supabase JWT.
 * Verifies token from Authorization: Bearer <token>
 * Sets req.user = { id: user.id }
 */
export const requireAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ success: false, error: 'Authorization header missing or invalid' });
    return;
  }

  const token = authHeader.substring(7);

  try {
    const { data: { user }, error } = await supabase.auth.getUser(token);

    if (error || !user) {
      res.status(401).json({ success: false, error: 'Invalid token' });
      return;
    }

    (req as any).user = { id: user.id };
    next();
  } catch (error) {
    res.status(401).json({ success: false, error: 'Authentication failed' });
  }
};