import React from "react";
import RootLayout from "../../component/layout/Layout";
import SettingsLayout from "../../component/settings/SettingsLayout";
import StorageSettings from "../../component/settings/StorageSettings";

const Storage = () => {
  return <StorageSettings />;
};

export default Storage;

Storage.getLayout = function getLayout(page) {
  return (
    <RootLayout>
      <SettingsLayout>{page}</SettingsLayout>
    </RootLayout>
  );
};