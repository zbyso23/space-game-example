import { t } from "../lang/lang";

export const LoadingScreen = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-50 text-gray-700">
      <div className="animate-pulse text-xl font-medium">{t('common.loading')}</div>
    </div>
  );
};
