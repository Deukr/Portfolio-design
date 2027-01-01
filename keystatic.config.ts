import { collection, config, fields } from "@keystatic/core";
import { block, wrapper } from "@keystatic/core/content-components";
import { createElement, Fragment } from "react";
import { storage } from "./keystatic.storage";
import { categories } from "./src/lib/categories";

// Case images go to public/images/work/<slug>/: Keystatic adds the slug folder itself.
const images = {
  directory: "public/images/work",
  publicPath: "/images/work/",
};

/** A required image field that accepts only the listed file types. */
function imageField(options: {
  label: string;
  description: string;
  extensions: string[];
  message: string;
  /** Only for fields inside the case text, where the file name is kept. */
  transformFilename?: (original: string) => string;
}) {
  const { extensions, message, ...rest } = options;
  const field = fields.image({ ...rest, ...images, validation: { isRequired: true } });
  const isAllowed = (extension: string) => extensions.includes(extension.toLowerCase());

  return {
    ...field,
    Input(props: Parameters<typeof field.Input>[0]) {
      return createElement(field.Input, {
        ...props,
        onChange(value: Parameters<typeof props.onChange>[0]) {
          if (value && !isAllowed(value.extension)) return window.alert(message);
          const extension = value?.extension.toLowerCase().replace("jpeg", "jpg");
          props.onChange(value && { ...value, extension: extension! });
        },
      });
    },
    validate(value: Parameters<typeof field.validate>[0]) {
      if (value && !isAllowed(value.extension)) throw new Error(message);
      return field.validate(value);
    },
  };
}

/** The required design direction of a case. A new case starts without one. */
function categoryField() {
  const field = fields.select({
    label: "Design category",
    description: "Required. The folder of the Projects page where the case is shown.",
    options: [
      { label: "Choose a category", value: "" },
      ...categories.map(({ id, title }) => ({ label: title, value: id })),
    ],
    defaultValue: "",
  });

  const message = "Choose a design category.";
  return {
    ...field,
    // The dropdown shows no error of its own, so it is added under it.
    Input(props: Parameters<typeof field.Input>[0]) {
      return createElement(
        Fragment,
        null,
        createElement(field.Input, props),
        props.forceValidation && !props.value
          ? createElement("p", { role: "alert", style: { color: "crimson", margin: 0, font: "14px system-ui, sans-serif" } }, message)
          : null,
      );
    },
    validate(value: Parameters<typeof field.validate>[0]) {
      if (!value) throw new Error(message);
      return field.validate(value);
    },
  };
}

/**
 * A safe and unique name for an image in the case text. All images of a case share one
 * folder, so two files with the same name would overwrite each other or the cover.
 */
function textImageName(original: string) {
  const dot = original.lastIndexOf(".");
  const name = original
    .slice(0, dot)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const unique = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  return `${name || "image"}-${unique}${original.slice(dot).toLowerCase()}`;
}

/** A WebP picture of a block of the case text. */
function blockImageField() {
  return imageField({
    label: "Image",
    description: "A WebP file.",
    extensions: ["webp"],
    message: "Images in the case text must be WebP files.",
    transformFilename: textImageName,
  });
}

function altField() {
  return fields.text({
    label: "Alt text",
    description: "What the picture shows, for people who cannot see it.",
    validation: { isRequired: true },
  });
}

/** How a picture of a block opens in the large view. Both are optional: older cases have neither. */
function viewFields() {
  return {
    viewMode: fields.select({
      label: "Initial viewing mode",
      description:
        "The scale of the image when it opens in the large view. It does not change the preview.",
      options: [
        { label: "Auto — automatic scaling", value: "auto" },
        { label: "Fit to window — show entire image", value: "window" },
        { label: "Fit to width — show full image width", value: "width" },
        { label: "Device size — original design width", value: "device" },
        { label: "Actual size — original file pixels", value: "actual" },
      ],
      defaultValue: "auto",
    }),
    designWidth: fields.integer({
      label: "Design width (px)",
      description:
        "For Device size: the width of the design in Figma, for example 375, 834 or 1440. Left empty, it is guessed from the file.",
      validation: { min: 1 },
    }),
  };
}

/** The blocks that can be inserted into the case text. Their look: CaseText.tsx. */
const caseBlocks = {
  "image-gallery": block({
    label: "Image gallery",
    description: "A grid of images that open in a large view.",
    schema: {
      title: fields.text({ label: "Title", description: "Optional." }),
      description: fields.text({ label: "Description", description: "Optional." }),
      columns: fields.select({
        label: "Columns",
        description: "On large screens. Smaller screens show fewer.",
        options: [
          { label: "2", value: "2" },
          { label: "3", value: "3" },
          { label: "4", value: "4" },
        ],
        defaultValue: "3",
      }),
      galleryWidth: fields.select({
        label: "Gallery width",
        description: "On phones the gallery always takes the full width.",
        options: [
          { label: "Full (100%)", value: "full" },
          { label: "Medium (75%)", value: "medium" },
          { label: "Compact (50%)", value: "compact" },
        ],
        defaultValue: "full",
      }),
      ratio: fields.select({
        label: "Preview ratio",
        options: [
          { label: "Cover (4:3)", value: "cover" },
          { label: "Portrait (4:5)", value: "portrait" },
          { label: "Illustration (16:9)", value: "illustration" },
        ],
        defaultValue: "cover",
      }),
      images: fields.array(
        fields.object({
          image: blockImageField(),
          alt: altField(),
          caption: fields.text({ label: "Caption", description: "Optional." }),
          wholeImage: fields.checkbox({
            label: "Show whole image",
            description: "The preview is not cropped.",
            defaultValue: false,
          }),
          ...viewFields(),
        }),
        {
          label: "Images",
          description: "Drag to change the order.",
          itemLabel: (props) => props.fields.alt.value || "Image",
          validation: { length: { min: 1 } },
        },
      ),
    },
  }),
  "image-with-text": wrapper({
    label: "Image with text",
    description: "An image and text in two columns. Write the text inside the block.",
    schema: {
      image: blockImageField(),
      alt: altField(),
      ...viewFields(),
      title: fields.text({ label: "Title", description: "Optional." }),
      imagePosition: fields.select({
        label: "Image position",
        options: [
          { label: "Left", value: "left" },
          { label: "Right", value: "right" },
        ],
        defaultValue: "left",
      }),
    },
  }),
};

/** The case text: formatted text with WebP images and blocks. */
function caseContent() {
  const field = fields.markdoc({
    label: "Case text",
    description: "Context, process, solution and outcome. Images must be WebP files.",
    options: { image: { ...images, transformFilename: textImageName } },
    components: caseBlocks,
  });

  return {
    ...field,
    Input(props: Parameters<typeof field.Input>[0]) {
      return createElement(field.Input, {
        ...props,
        onChange(value: Parameters<typeof props.onChange>[0]) {
          // Images of another type (button, paste or drop) are removed at once.
          const wrong: { from: number; to: number }[] = [];
          value.doc.descendants((node, from) => {
            if (node.type.name === "image" && !/\.webp$/i.test(node.attrs.filename)) {
              wrong.push({ from, to: from + node.nodeSize });
            }
          });
          if (wrong.length === 0) return props.onChange(value);

          // From the end, so that the earlier positions stay valid.
          const removal = wrong.reverse().reduce((tr, { from, to }) => tr.delete(from, to), value.tr);
          props.onChange(value.apply(removal));
          window.alert("Images in the case text must be WebP files.");
        },
      });
    },
  };
}

export default config({
  storage,
  locale: "en-US",
  collections: {
    work: collection({
      label: "Work",
      // The trailing slash gives each case its own folder: <slug>/index.mdoc.
      path: "src/content/work/*/",
      // The "Preview" link of a saved case: src/app/(site)/preview/.
      previewUrl: "/preview/start?slug={slug}",
      slugField: "slug",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["order", "draft"],
      schema: {
        title: fields.text({
          label: "Title",
          description: "The name of the case, for example: MY TURN — Multilingual flyer design.",
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: "Page address (slug)",
          description:
            "The last part of the page address, for example: my-turn-flyer. Use only small Latin letters, numbers and hyphens.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9-]+$/,
              message: "Use only small Latin letters, numbers and hyphens.",
            },
          },
        }),
        category: categoryField(),
        role: fields.text({
          label: "Role",
          description: "Your role in the project, for example: Graphic designer.",
          validation: { isRequired: true },
        }),
        year: fields.integer({
          label: "Year",
          description: "The year of the project, for example: 2026.",
          validation: { isRequired: true },
        }),
        order: fields.integer({
          label: "Order",
          description:
            "The position of the case in the list: 1 comes first. Give every case its own number.",
          validation: { isRequired: true },
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description: "Kinds of work, for example: Print design, Editorial design.",
          itemLabel: (props) => props.value,
        }),
        summary: fields.text({
          label: "Short description",
          description: "One sentence about the case.",
          validation: { isRequired: true },
        }),
        cover: imageField({
          label: "Cover image",
          description: "The main picture of the case. A WebP file.",
          extensions: ["webp"],
          message: "The cover image must be a WebP file.",
        }),
        coverAlt: fields.text({
          label: "Cover image description",
          description:
            "What the picture shows, for people who cannot see it (alt text).",
          validation: { isRequired: true },
        }),
        content: caseContent(),
        draft: fields.checkbox({
          label: "Draft",
          description: "Turn on while the case is not ready to be shown.",
          defaultValue: false,
        }),
        ogImage: imageField({
          label: "Sharing image",
          description:
            "The picture shown when the page is shared in social media or messengers. A JPG or PNG file.",
          extensions: ["jpg", "jpeg", "png"],
          message: "The sharing image must be a JPG or PNG file.",
        }),
      },
    }),
  },
});
