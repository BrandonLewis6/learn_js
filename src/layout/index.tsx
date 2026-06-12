import { Layout, Menu, Watermark } from 'antd';
import NavHeader from '@/components/NavHeader';
import NavFooter from '@/components/NavFooter';
import { Outlet } from 'react-router-dom';
import styles from "./index.module.less";
import { useEffect } from 'react';
import api from '@/api';
import store from '@/store';

const { Sider, Content } = Layout;

const App: React.FC = () => {

    useEffect(() => {
        api.getUserInfo().then((data) => {
            store.updateUserInfo(data);
        }).catch((err) => {
            console.error('获取用户信息失败', err);
        });
    }, []);
    return (
        <Watermark content="test">
            <Layout>
                <Sider trigger={null} >
                    <div className="demo-logo-vertical" />
                    <Menu
                    />
                </Sider>
                <Layout>
                    <NavHeader />
                    <Content className={styles.content}>
                        <div className={styles.wrapper}>
                            <Outlet />
                        </div>
                        <NavFooter />
                    </Content>
                </Layout>
            </Layout>
        </Watermark>

    );
};

export default App;