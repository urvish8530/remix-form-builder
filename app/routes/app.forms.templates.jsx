import {
  Page,
  Card,
  Tabs,
  ResourceList,
  ResourceItem,
  Text,
  Thumbnail,
  BlockStack,
  Button,
} from "@shopify/polaris";
import {useState, useCallback} from "react";

// Dummy templates data
const templates = [
  {
    id: "1",
    category: "Contact",
    name: "Basic contact form",
    description: "Simple contact form",
    image: "https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png",
  },
  {
    id: "2",
    category: "Contact",
    name: "Contact form with image",
    description: "Contact form template with image",
    image: "https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png",
  },
  {
    id: "3",
    category: "Register",
    name: "Create an account",
    description: "Registration form template",
    image: "https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png",
  },
];

export default function TemplatesPage() {
  const [selected, setSelected] = useState(0);

  const categories = [
    {id: "all", content: "All"},
    {id: "contact", content: "Contact"},
    {id: "register", content: "Register"},
    {id: "popup", content: "Popup"},
    {id: "booking", content: "Booking"},
    {id: "order", content: "Order"},
    {id: "survey", content: "Survey"},
    {id: "warranty", content: "Warranty"},
    {id: "wholesale", content: "Wholesale"},
    {id: "thirdparty", content: "Third party"},
  ];

  const handleTabChange = useCallback((selectedTabIndex) => setSelected(selectedTabIndex), []);

  // Filter templates based on selected tab
  const selectedCategory = categories[selected].content;
  const filteredTemplates =
    selectedCategory === "All"
      ? templates
      : templates.filter((tpl) => tpl.category === selectedCategory);

  return (
    <Page title="Form templates">
      <Tabs tabs={categories} selected={selected} onSelect={handleTabChange}>
        <Card>
          <ResourceList
            resourceName={{singular: "template", plural: "templates"}}
            items={filteredTemplates}
            renderItem={(item) => {
              const {id, name, description, image} = item;
              return (
                <ResourceItem id={id} accessibilityLabel={`View details for ${name}`}>
                  <BlockStack gap="200">
                    <Thumbnail source={image} alt={name} size="large" />
                    <Text variant="headingMd">{name}</Text>
                    <Text>{description}</Text>
                    <Button onClick={() => alert(`Selected: ${name}`)}>Select</Button>
                  </BlockStack>
                </ResourceItem>
              );
            }}
          />
        </Card>
      </Tabs>
    </Page>
  );
}
