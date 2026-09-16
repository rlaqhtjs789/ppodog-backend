import { UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    const fakeJwt = { sign: () => 'fake-jwt' };
    const fakePrisma = {
      user: {
        upsert: () => ({ id: 'user_1' }),
      },
    };
    service = new AuthService(fakeJwt as any, fakePrisma as any);
  });

  it('카카오가 실패 응답을 주면 401을 던진다', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
    });

    await expect(service.loginWithKakao('bad-token')).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('정상 토큰이면 accessToken을 발급한다', async () => {
    process.env.KAKAO_APP_ID = '12345';

    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: () =>
          Promise.resolve({ id: 123, expires_in: 3600, app_id: 12345 }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: () =>
          Promise.resolve({ id: 123, kakao_account: { email: 'a@b.com' } }),
      }) as any;

    const result = await service.loginWithKakao('good-token');

    expect(result).toEqual({ accessToken: 'fake-jwt' });
  });

  it('다른 앱 토큰이면 401을 던진다', async () => {
    process.env.KAKAO_APP_ID = '12345';

    global.fetch = jest.fn().mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({ id: 999999, expires_in: 3600, app_id: 99999 }),
    }) as any;

    await expect(service.loginWithKakao('good-token')).rejects.toThrow(
      UnauthorizedException,
    );
  });
});
