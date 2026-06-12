import { DownOutlined, MenuFoldOutlined } from "@ant-design/icons";
import styles from "./index.module.less";
import { Breadcrumb, Dropdown, Space, Switch, type MenuProps } from 'antd';
import store from "@/store";



const NavHeader = () => {
    const breadcrumbItems = [//
        {
            title: '首页',
        },
        {
            title: '工作台',
        },
    ]
    const items: MenuProps['items'] = [
        {
            label: store.userInfo.userEmail,
            key: 'email',
        },
        {
            label: "退出",
            key: 'exit',
        },
    ];

    const onClick: MenuProps['onClick'] = ({ key }) => {
        if (key === 'exit') {
            localStorage.removeItem('token');
            store.token = '';
            location.href = '/login?callback=' + encodeURIComponent(location.href);
        }
    }

    return (
        <div className={styles.NavHeader}>
            <div className={styles.left}>
                <MenuFoldOutlined style={{ marginRight: 10 }} />
                <Breadcrumb
                    items={breadcrumbItems}
                />
            </div>
            <div className={styles.right}>
                <Switch checkedChildren="黑暗" unCheckedChildren="默认" style={{ marginRight: 10 }} />
                <Dropdown menu={{ items, onClick }} trigger={['click']}>
                    <span>{store.userInfo.userName}</span>
                </Dropdown>

            </div>
        </div>
    );
};

export default NavHeader;