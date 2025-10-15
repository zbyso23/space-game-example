import { t } from "../lang/lang";

export const ErrorScreen = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-red-100 text-red-800">
      <div className="text-center">
        <h1 className="text-2xl font-semibold mb-2">{t('errors.somethingWrong')}</h1>
        <p className="text-sm">Zkuste to prosím později.</p>
      </div>
    </div>
  );
};