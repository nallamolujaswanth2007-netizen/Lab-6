function PageWrapper({ children }) {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="w-full max-w-md space-y-6">
        {children}
      </div>
    </div>
  );
}

export default PageWrapper;
