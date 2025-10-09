import {
  Page,
  Card,
  Text,
  BlockStack,
  LegacyCard,
  EmptyState,
  Link,
} from "@shopify/polaris";
import { TitleBar } from "@shopify/app-bridge-react";
import { ImportIcon } from "@shopify/polaris-icons";
import {useNavigate } from "@remix-run/react";
export default function FormPage() {
    const navigate = useNavigate();
  return (
    <Page
      title="Forms"
      primaryAction={{ content: "Create new form", url: '/app/forms/templates' }}
      secondaryActions={[{ content: "Import forms", icon: ImportIcon }]}
    >
      <LegacyCard sectioned>
        <EmptyState
          heading="Manage your inventory transfers"
          action={{ content: "Create form" }}
          secondaryAction={{
            content: "Learn more",
            url: "https://help.shopify.com",
          }}
          image="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png"
        >
          <p>Track and receive your incoming inventory from suppliers.</p>
        </EmptyState>
      </LegacyCard>
    </Page>
  );
}
