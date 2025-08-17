export default function Process() {
  return (
    <div className="w-[90%] mx-auto relative h-screen lg:h-[70vh] my-10 flex flex-col items-center">
      <h1 className="text-3xl lg:text-5xl font-extrabold text-blue-500 text-center">
        What’s the Process?
      </h1>
      <p className="text-center max-w-md mx-auto mb-10">
        All the products and services we build require all or combination of
        these processes
      </p>
      <div className="max-w-4xl flex flex-col lg:flex-row justify-center gap-4 items-center">
        <div className="relative h-auto w-auto">
          <div className="bg-card p-6 max-w-2xs relative top-24 py-12 rounded-sm">
            <h1>Design</h1>
            <p className="text-ring text-sm">
              Wireframing, User flow/stories, UIUX, Creating test cases,
              Prototyping, Technical Design.
            </p>
          </div>
          <div className="bg-[#010734] p-6 max-w-3xs absolute top-0 left-4 rounded-xl">
            <h1>Research</h1>
            <p className="text-ring text-sm">
              Planning, Understanding project requirements, Ideation and
              Analysis, Focused group
            </p>
          </div>
        </div>
        <div>
          <div className="relative h-auto w-auto mt-10 lg:mt-0">
            <div className="bg-card p-6 max-w-2xs relative top-24 py-12 rounded-sm">
              <h1>Iteration / Maintenance</h1>
              <p className="text-ring text-sm">
                Client engagement and training, 24/7 Support, Bug fixes,
                Reporting and analysis.
              </p>
            </div>
            <div className="bg-[#010734] h-32 w-[90%] max-w-3xs absolute top-0 left-4 rounded-xl z-10 p-6">
              <h1>Development</h1>
              <p className="text-ring text-sm">
                Agile development, Rapid deployment, Alpha and Beta Testing, MVP
                and full rollout.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
