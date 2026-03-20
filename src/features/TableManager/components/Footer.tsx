import React from 'react';

import { Flex, Typography, Space } from 'antd';
import { GithubOutlined } from '@ant-design/icons';

const { Link } = Typography;

const Footer: React.FC = () => {
    return (
        <Flex justify="center" style={{ marginTop: 21, paddingBottom: 10 }}>
            <Link
                href="https://github.com/SheeetFace"
                target="_blank"
            >
                <Space>
                    <GithubOutlined style={{ fontSize: '24px' }} />
                    <span>Built by SheeetFace</span>
                </Space>
            </Link>
        </Flex>
    );
};

export default Footer;
