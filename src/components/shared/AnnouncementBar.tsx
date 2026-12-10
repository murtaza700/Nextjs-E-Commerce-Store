import { Truck } from "lucide-react";

const AnnouncementBar = () => {
  return (
    <div className="w-full flex items-center justify-center gap-1 bg-white text-primary px-2 py-1 text-center">
      <span className="text-sm font-semibold font-sans">
        Free Shipping on Orders Above Rs. 5,000
      </span>
      <Truck />
    </div>
  );
};

export default AnnouncementBar;
