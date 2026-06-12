import resso from 'resso';
import { type User } from '@/types/api';

const store = resso({
    userInfo: {} as User.UserItem,
    token: '',
    updateUserInfo(userInfo: User.UserItem) {
        store.userInfo = userInfo;
    },
});

export default store;