import { Request } from 'express';
import { JwtPayloadDto } from '../dto/jwt-payload.dto';

export interface AuthenticatedRequest extends Request {
  user: JwtPayloadDto;
}
