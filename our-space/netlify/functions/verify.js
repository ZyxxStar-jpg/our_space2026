export const handler = async (event) => {
    if (event.httpMethod !== "POST") {
      return { statusCode: 405, body: "Method Not Allowed" };
    }
  
    try {
      const { passcode } = JSON.parse(event.body || "{}");
  
      // Mengambil password rahasia dari Environment Variables di server Netlify
      const PASS_HIM = process.env.PASS_HIM;
      const PASS_HER = process.env.PASS_HER;
  
      if (passcode && passcode === PASS_HIM) {
        return {
          statusCode: 200,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ success: true, role: "Him" }),
        };
      }
  
      if (passcode && passcode === PASS_HER) {
        return {
          statusCode: 200,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ success: true, role: "Her" }),
        };
      }
  
      return {
        statusCode: 401,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ success: false, message: "Wrong passcode. Access denied." }),
      };
    } catch (error) {
      return {
        statusCode: 500,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ success: false, message: "Server error." }),
      };
    }
  };