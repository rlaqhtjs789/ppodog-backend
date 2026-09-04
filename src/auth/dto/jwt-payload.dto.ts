export class JwtPayloadDto {
  sub: string;
  // 토큰 발급시간
  iat: number;
  // 토큰 만료시간
  exp: number;
}
