import { test, expect } from '@playwright/test';
import { ApiHelper } from '../../utils/apiHelper';
import { FakerUtil } from '../../utils/fakerUtil';

test.describe('Enterprise Users REST API Endpoints @regression @api', () => {
  let apiHelper: ApiHelper;

  test.beforeAll(async ({ request }) => {
    apiHelper = new ApiHelper(request);
  });

  test('GET users - Retrieve enterprise active staff', async () => {
    const result = await apiHelper.get('/api/v1/users');
    expect(result.status).toBe(200);
    expect(Array.isArray(result.body.data)).toBeTruthy();
  });

  test('POST user - Provision and onboard fake staff', async () => {
    const fakeUser = FakerUtil.getFakeUser();
    const result = await apiHelper.post('/api/v1/users', fakeUser);
    expect(result.status).toBe(201);
  });

  test('DELETE user - Deprovision offboarded staff', async () => {
    const userId = '10582';
    const result = await apiHelper.delete(`/api/v1/users/${userId}`);
    expect(result.status).toBe(200);
  });
});
