import React from "react";
import { DownOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Dropdown, Space } from "antd";

const items: MenuProps["items"] = [
  {
    key: "1",
    label: "Cai dat",
  },
  {
    key: "2",
    label: "Doi mat khau",
  },
  {
    key: "1",
    label: "Dang xuat",
  },
];

const Dropdowns: React.FC = () => (
  <Dropdown menu={{ items }}>
    <a onClick={(e) => e.preventDefault()}>
      <Space>
        Nguyen Van Nam
        <DownOutlined />
      </Space>
    </a>
  </Dropdown>
);

export default Dropdowns;
