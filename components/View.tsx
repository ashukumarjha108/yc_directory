import Ping from "@/components/Ping";
import { client } from "@/sanity/lib/client";
import { STARTUP_VIEWS_QUERY } from "@/sanity/lib/queries";
import { writeClient } from "@/sanity/lib/write-client";
import "./View.css";

const View = async ({ id }: { id: string }) => {
  const { views: totalViews } = await client
    .withConfig({ useCdn: false })
    .fetch(STARTUP_VIEWS_QUERY, { id });

  // Increment view count directly (no unstable_after)
  await writeClient.patch(id).set({ views: totalViews + 1 }).commit();

  return (
    <div className="view-container">
      <div className="ping-wrapper">
        <Ping />
      </div>

      <p className="view-text">
        <span className="view-count">Views: {totalViews}</span>
      </p>
    </div>
  );
};

export default View;
