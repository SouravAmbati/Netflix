import axios from "axios";

export const authenticate = async (req, res, next) => {
  try {

    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access token required"
      });
    }

    // Ask Auth Service to verify the token
    const response = await axios.post(
      "http://localhost:3001/auth/verify",
      {},
      {
        headers: {
          Authorization: token
        },
        timeout: 3000
      }
    );

    // Store authenticated user information
    req.user = response.data.user;

    // Allow request to continue
    next();

  } catch (error) {

    return res.status(401).json({
      success: false,
      message: "Unauthorized access"
    });

  }
};