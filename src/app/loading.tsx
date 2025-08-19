import Loader from "@/components/ui/Loader";

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-gray-50">
      <div className="text-center">
        <Loader size="lg" message="Boiling the noodles..." />
      </div>
    </div>
  );
}