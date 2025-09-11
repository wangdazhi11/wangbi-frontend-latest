import { GithubOutlined } from '@ant-design/icons';
import { DefaultFooter } from '@ant-design/pro-components';
import React from 'react';

const Footer: React.FC = () => {
  return (
    <DefaultFooter
      style={{
        background: 'none',
      }}
      copyright="Powered by 得志"
      links={[
        {
          key: 'gitHub仓库地址',
          title: '您的私人助手',
          href: 'https://github.com/wangdazhi11',
          blankTarget: true,
        },
        {
          key: 'github',
          title: <GithubOutlined />,
          href: 'https://github.com/wangdazhi11',
          blankTarget: true,
        },
        {
          key: 'abc',
          title: 'gitHub仓库地址',
          href: 'https://github.com/wangdazhi11',
          blankTarget: true,
        },
      ]}
    />
  );
};

export default Footer;
