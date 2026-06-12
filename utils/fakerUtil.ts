export class FakerUtil {
  static getFakeUser() {
    const id = Math.floor(Math.random() * 10000);
    return {
      firstName: `Test`,
      lastName: `User${id}`,
      username: `user_${id}`,
      email: `test_user_${id}@enterprise.com`,
      password: `Pass_${id}!_Secure`
    };
  }

  static getFakeProduct() {
    const id = Math.floor(Math.random() * 1000);
    return {
      name: `Enterprise Service Pack-${id}`,
      sku: `SKU-${id}-ENT`,
      price: parseFloat((Math.random() * 500 + 10).toFixed(2))
    };
  }
}
