

export default function MyHeader({email='default', isLoginPage=false}) {

    // var ui;

    // if (isLoginPage) {
    //     ui = (
    //         <div>
    //              <span>회원가입</span>
    //         </div>
    //     )
    // }else{
    //     ui = (
    //         <div>
    //             <span>마이페이지지</span>
    //             <span>로그아웃</span>
    //         </div>
    //     )

    // }


    return (
        <header className="header">
            <span>{email}</span>
            {isLoginPage ? 
                <div>
                    <span>회원가입</span>
                </div>
                :
                <div>
                    <span>마이페이지</span>
                    <span>로그아웃</span>
                </div>
            }
        </header>
    )
}