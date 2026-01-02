export default function CreateCampaign() {
  return (
    <div className="max-w-xl bg-white p-6 rounded-lg shadow">
      <h1 className="text-xl font-bold mb-4">Create Campaign</h1>

      <label className="block mb-3">
        <span className="text-sm">Campaign Name</span>
        <input className="w-full border p-2 rounded mt-1" />
      </label>

      <label className="block mb-3">
        <span className="text-sm">Subject</span>
        <input className="w-full border p-2 rounded mt-1" />
      </label>

      <button className="bg-black text-white px-4 py-2 rounded mt-4">
        Save Campaign
      </button>
    </div>
  );
}
