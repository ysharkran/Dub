import { PageContent } from "@/ui/layout/page-content";
import { PageWidthWrapper } from "@/ui/layout/page-width-wrapper";
import { InfoTooltip, TooltipContent } from "@dub/ui";
import { ReactNode } from "react";
import { DomainsHeader } from "./header";

export default function DomainsLayout({ children }: { children: ReactNode }) {
  return (
    <PageContent
      title="Domains"
      titleInfo={
        <InfoTooltip
          content={
            <TooltipContent
              title="Learn more about how to add, configure, and verify custom domains on Dub."
              href="https://dub.co/help/article/how-to-add-custom-domain"
              target="_blank"
              cta="Learn more"
            />
          }
        />
      }
    >
      <PageWidthWrapper>
        <div className="grid gap-4">
          <DomainsHeader />
          {children}
        </div>
      </PageWidthWrapper>
    </PageContent>
  );
}
