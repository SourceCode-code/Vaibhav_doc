class ENV {
  
  getCredentials(type) {

    const credentials = {};
    if (type == "Eng") {
      credentials["username"] = "xfUwtTOUR";
      credentials["password"] = "JqxfUwtE7577";
      credentials["secret"] = 'P:WSGW\\7QU7OKYO]';
      return credentials;
    }
    if (type == "TestEnv") {
      credentials["Testusername"] = "[ZZ:^8H";
      credentials["Testpassword"] = "vu;\\sI9hyh*_";
      credentials["GolbalTestuser"] = "futxsk";
      credentials["GolbalTestPwd"] = "U2FsdGVkX19rT5fwXme2PJyck7GVa6c3DMsOlpbSQQz/YUcxpHqFDSklIkewh3zH9IW3jEJzRjdvpgmhTls5iA==";
      return credentials;
    }
    if (type == "LOISTestEnv") {
      credentials["LOISTestEnvpassphrase"] = "23dff0dd44e87aa0018e720f06ac4a26";
      credentials["LOISTestEnvclientid"] = "U2FsdGVkX1/OA4PtIk7Ukgp/J0Kv69markydlh8yQD4DrhErIjFmZhFZUVDspDKIXyieb98ur9WBa3bfhwbcAeid3M1ew/7mfQTsmXeNj/4=";
      credentials["LOISTestEnvclientsecret"] = "U2FsdGVkX1/BWJpFO5Qe9iPeztnzh4e9D14Tdklb+qv3QqVIraXy1ktfZnDSFitlR59XKA6wfiuRHdbBI2nA+HuAP7YPp97cGy50VVb+alF8jURvT5xrpOsFjTbbNXgD";
      return credentials;
    }
    if (type == "LOISPrelive") {
      credentials["LOISPrelivepassphrase"] = "dc328afe95f6c49eaecd064db15bde06";
      credentials["LOISPreliveclientid"] = "U2FsdGVkX1+yy2gqiZDwaNI3aLA2o4MwTO5qussVJKAuJsyrxUcIiFK4yiQW3iiATw6WLK8JtvNKRFCSf9TB1IQFKQgZE37yQZ7I5AGZ2x4=";
      credentials["LOISPreliveclientsecret"] = "U2FsdGVkX18DSWNril0hFawagp9rlqSI7LLdJRc0R71w4ovJPTY6bqkhjmW2+dGb2HpHPFto+XTROn6EbKyaUHQAQgXVaJuFYUQXTrBiel/0PNWmMQ1Cdyi4tky6eLxS";
      return credentials;
    }
    if (type == "LOISQS") {
      credentials["LOISQSpassphrase"] = "1af20ac896521e17c00140fc97f77085";
      credentials["LOISQSlientid"] = "U2FsdGVkX19bF7nHqkxjpJxuI+k+OAsMeuP5ldSFA7ALEXasa7BRz1/o+YBHUxJhAsnGL6Dk2S0gr89RnCYCNgKHNYT/iAalqNapTsFCkNU=";
      credentials["LOISQSclientsecret"] = "U2FsdGVkX19zkuwaUFZzs7GReucYL4Zy90FiOIK+tqIMGLQdlS/mEiiaWnUkQeg3gKli1lGK8K5RBfNXKlEYD+X/4opwf1Nj9Sy9mPktQOazwDkv7X1mrNAfQBotmzO9";
      return credentials;
    }
    
   
  }
}
export const env = new ENV();
