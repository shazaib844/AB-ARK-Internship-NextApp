import { getMessages } from "@/lib/(day7 lib)/messages";

export default async function MessagesPage() {
  const messages = await getMessages();

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center py-10">
      <div className="w-full max-w-xl">
        <h1 className="text-2xl font-semibold text-center mb-6">Messages</h1>

        {messages.length === 0 && (
          <p className="text-center text-gray-500">No messages yet.</p>
        )}

        <ul className="space-y-4">
          {messages.map((msg) => (
            <li
              key={msg.id}
              className="bg-white border rounded-xl shadow-sm p-4"
            >
              <div className="flex justify-between items-center">
                <strong className="text-lg">{msg.name}</strong>
                <span className="text-sm text-gray-500">
                  {new Date(msg.createdAt).toLocaleString()}
                </span>
              </div>

              <p className="text-sm text-gray-600 mt-1">{msg.email}</p>

              <p className="mt-2 text-gray-800">{msg.message}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
