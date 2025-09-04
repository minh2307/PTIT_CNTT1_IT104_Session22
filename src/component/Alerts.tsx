import { Alert } from "antd";
import React from "react";

export const Alerts = () => {
  return (
    <>
      <Alert message="Them tai khoan thanh cong" type="success" />
      <br />
      <Alert message="Them moi tai khoan that bai" type="error" />
      <br />
      <Alert message="Ten khong duoc de trong" type="warning" />
    </>
  );
};
