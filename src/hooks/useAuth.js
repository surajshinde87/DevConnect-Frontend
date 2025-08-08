// src/hooks/useAuth.js
const useAuth = () => {
  return !!localStorage.getItem("token");
};

export default useAuth;
