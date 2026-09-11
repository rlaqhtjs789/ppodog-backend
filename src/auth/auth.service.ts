import {
  BadGatewayException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { KakaoUserInfoDto } from './dto/kakao-user-info.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { KakaoTokenInfoDto } from './dto/kakao-token-info.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  login(userId: string) {
    const payload = { sub: userId };
    return { accessToken: this.jwtService.sign(payload) };
  }

  async loginWithKakao(accessToken: string) {
    const tokenInfoResponse = await fetch(
      'https://kapi.kakao.com/v1/user/access_token_info',
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );
    if (!tokenInfoResponse.ok) {
      throw new UnauthorizedException('Invalid Kakao access token');
    }

    const tokenInfo: unknown = await tokenInfoResponse.json();
    if (!this.isKakaoTokenInfo(tokenInfo)) {
      throw new BadGatewayException('Invalid response from Kakao');
    }
    if (String(tokenInfo.app_id) !== process.env.KAKAO_APP_ID) {
      throw new UnauthorizedException('Invalid Kakao app id');
    }

    const response = await fetch('https://kapi.kakao.com/v2/user/me', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new UnauthorizedException('Invalid Kakao access token');
    }

    const kakaoUser: unknown = await response.json();

    if (!this.isKakaoUserInfo(kakaoUser)) {
      throw new BadGatewayException('Invalid response from Kakao');
    }

    const providerId = String(kakaoUser.id);
    const user = await this.prisma.user.upsert({
      where: {
        provider_providerId: {
          provider: 'KAKAO',
          providerId,
        },
      },
      update: {},
      create: {
        provider: 'KAKAO',
        providerId,
        email: kakaoUser.kakao_account?.email ?? null,
      },
    });

    return this.login(user.id);
  }

  private isKakaoUserInfo(value: unknown): value is KakaoUserInfoDto {
    return (
      typeof value === 'object' &&
      value !== null &&
      'id' in value &&
      typeof value.id === 'number'
    );
  }

  private isKakaoTokenInfo(value: unknown): value is KakaoTokenInfoDto {
    return (
      typeof value === 'object' &&
      value !== null &&
      'id' in value &&
      typeof value.id === 'number' &&
      'expires_in' in value &&
      typeof value.expires_in === 'number' &&
      'app_id' in value &&
      typeof value.app_id === 'number'
    );
  }
}
