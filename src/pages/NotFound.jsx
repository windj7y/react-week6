import { useEffect } from "react";
import { useNavigate } from "react-router";

const NotFound = () => {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      navigate('/', {
        replace: true
      })
    }, 3000);
  }, [navigate])

  return (<>
    <div className="container">
      <h2 className="mb-3">此頁面不存在或已被移除</h2>
      <p>請稍候，系統將自動帶您回到首頁</p>
    </div>
  </>);
}

export default NotFound;