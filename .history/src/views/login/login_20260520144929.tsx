import '@/views/login/index.less'
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Form, Input } from 'antd';

function Login() {
    const onFinish = (values: any) => {
        console.log('Received values of form: ', values);
    };
    return <div className="login">
        <div className="login-wrapper">
            <div className='title'>系统登录</div>
            x
        </div>

    </div>
}

export default Login