import type { Product } from "@/types/product";

export interface CraftCapacityMetric {
  label: string;
  value: string;
}

export interface CraftCapacityDetail {
  title: string;
  image: string;
  alt: string;
  text: string;
}

export interface CraftCapacityProfile {
  eyebrow: string;
  heading: string;
  description: string;
  metrics: CraftCapacityMetric[];
  details: CraftCapacityDetail[];
}

export function getCraftCapacityProfile(product: Product): CraftCapacityProfile {
  const primaryImage = product.images[0];

  if (product.category === "perfumes") {
    const concentration = product.variants?.[0]?.subLabel || "Extrait de Parfum";
    const volume = product.specs?.capacity || "100 ml / 3.4 fl oz";
    return {
      eyebrow: "Craft & Capacity",
      heading: "Architectural Flacon & Volume",
      description:
        "Housed in heavy architectural glass with a fine mist atomizer, each 100 ml Extrait de Parfum bottle is crafted for clean projection and lasting everyday presence.",
      metrics: [
        { label: "Volume / Size", value: volume },
        { label: "Concentration", value: concentration },
        { label: "Formulation", value: "Fine French Perfume Oils" },
        { label: "Bottle", value: "Heavy Architectural Glass" },
      ],
      details: [
        {
          title: `${volume} Edition`,
          image: primaryImage,
          alt: product.altText,
          text: `Full-size ${volume} ${concentration} crafted for day-to-night wear.`,
        },
        {
          title: "Heavy Architectural Glass",
          image: "/products/perfume-glass-detail.jpg",
          alt: "Heavy architectural glass perfume bottle detail",
          text: "Weighted clear glass flacon engineered for dressing-table permanence and steady mist atomization.",
        },
        {
          title: "Fine French Perfume Oils",
          image: "/products/perfume-formulation-notes.jpg",
          alt: "Fine French perfume oil formulation and botanicals",
          text: "High-concentration fragrance oils balanced for smooth projection without harsh alcohol openings.",
        },
      ],
    };
  }

  if (product.category === "shirts") {
    const sizes = product.variants?.[0]?.sizes?.join(", ") || "S, M, L, XL, XXL";
    return {
      eyebrow: "Craft & Capacity",
      heading: "60 LEA Pure Linen & Unisex Fit",
      description:
        "Woven from organically sourced long-staple flax in a breathable 60 LEA weave and tailored in a relaxed unisex silhouette across S through XXL.",
      metrics: [
        { label: "Available Sizes", value: sizes },
        { label: "Fit & Cut", value: "Relaxed Unisex Silhouette" },
        { label: "Fabric Grade", value: "60 LEA Pure Linen" },
        { label: "Origin Fiber", value: "100% Organically Sourced Flax" },
      ],
      details: [
        {
          title: `${product.variants?.[0]?.label || "Pure Linen"} Shade`,
          image: primaryImage,
          alt: product.altText,
          text: `Tailored across ${sizes}; choose your true size for a clean drape or size up for extra room.`,
        },
        {
          title: "60 LEA Flax Weave",
          image: "/products/shirt-linen-weave.jpg",
          alt: "Close-up of AMBRÉ 60 LEA pure linen fabric weave",
          text: "Natural hollow flax fibers allow steady airflow and quick moisture release in warm climates.",
        },
        {
          title: "Unisex Drape & Tailoring",
          image: "/products/shirt-ivory-model.jpg",
          alt: "Relaxed unisex drape of AMBRÉ 60 LEA linen shirt",
          text: "Structured collar and effortless drape suited for workdays, travel, and weekend wear.",
        },
        {
          title: "Four Timeless Palette Shades",
          image: "/images/hero-shirts-group.jpg",
          alt: "AMBRÉ 60 LEA pure linen shirt collection in Ivory, Warm Sand, Charcoal, and Sage Olive",
          text: "Easy cold-water gentle machine wash care; line dry in shade to preserve the natural linen handfeel.",
        },
      ],
    };
  }

  if (product.category === "wallets") {
    return {
      eyebrow: "Craft & Capacity",
      heading: "Slim Profile & Daily Capacity",
      description:
        "Crafted from supple full-grain leather with reinforced stitching and burnished edges, engineered to hold up to 10 cards and flat Indian currency notes without bulk.",
      metrics: [
        { label: "Card Capacity", value: "Up to 10 Cards" },
        { label: "Currency Slot", value: "Flat Full-Length Note Sleeve" },
        { label: "Profile", value: "Slim Everyday Bifold" },
        { label: "Material & Finish", value: "Full-Grain Leather · Burnished" },
      ],
      details: [
        {
          title: "10-Card & Currency Capacity",
          image: "/products/wallet-open-capacity.jpg",
          alt: "Open slim leather wallet neatly organized with currency notes and up to 10 cards",
          text: "Dedicated multi-card slots paired with a flat full-length currency compartment for INR notes.",
        },
        {
          title: `${product.variants?.[0]?.label || "Full-Grain"} Finish`,
          image: primaryImage,
          alt: product.altText,
          text: "Supple full-grain leather finished with reinforced perimeter stitching and hand-burnished edges.",
        },
        {
          title: "Pocket-Ready Slim Form",
          image: "/images/hero-leather.jpg",
          alt: "AMBRÉ slim full-grain leather bifold wallet",
          text: "Compact bifold proportions designed to sit flat in front or back pockets without unnecessary bulk.",
        },
      ],
    };
  }

  switch (product.bagStyle) {
    case "laptop-tote":
      return {
        eyebrow: "Craft & Capacity",
        heading: "Inside & Base Construction",
        description:
          "Built to carry your 14-inch MacBook Air, charger, notebook, and daily essentials with a reinforced vegan leather base and protective metal rivets.",
        metrics: [
          { label: "Laptop Size", value: 'Fits 14" MacBook Air' },
          { label: "Main Storage", value: "2 Main Zip Compartments" },
          { label: "Inner & Outer Pockets", value: "2 Slip + 2 Zip Pockets" },
          { label: "Base & Body", value: "Jacquard + Vegan Leather & 4 Rivets" },
        ],
        details: [
          {
            title: "2 Main Zippers & Slip Pockets",
            image: "/products/laptop-tote-inside-detail.jpg",
            alt: "Inside zipper pocket, 2 main zipper compartments, and 2 slip pockets",
            text: "Dual main compartments, 2 slip pockets for phone & AirPods, plus an inside zipper pocket.",
          },
          {
            title: "Leather Base & 4 Brass Rivets",
            image: "/products/laptop-tote-base-detail.jpg",
            alt: "Vegan leather base with 4 metal rivets for upright support",
            text: "Structured diagonal leatherette lower panel with 4 protective brass rivets for upright support.",
          },
          {
            title: "Woven Jacquard Silhouette",
            image: primaryImage,
            alt: product.altText,
            text: "Sized cleanly for daily commutes with a 14-inch MacBook Air, charger, and A4 documents.",
          },
        ],
      };

    case "long-tote": {
      const isHeritageWideTote = product.images.includes("/products/tote-dimensions-detail.jpg");
      const dimensions = isHeritageWideTote
        ? '16" Top × 12" Base × 12" H × 4" D'
        : '13" Top × 10.5" Base × 14" H × 3.25" D';
      const dimensionsTitle = isHeritageWideTote
        ? '16" × 12" × 4" Dimensions'
        : '13" × 14" × 3.25" Dimensions';
      const dimensionsImage = isHeritageWideTote
        ? "/products/tote-dimensions-detail.jpg"
        : "/products/long-tote-dimensions-detail.png";
      const backImage = isHeritageWideTote
        ? "/products/tote-back-detail.jpg"
        : "/products/long-tote-back-detail.jpg";

      return {
        eyebrow: "Craft & Capacity",
        heading: "Proportions, Craft & Capacity",
        description:
          "Spacious woven jacquard tote with golden-finish dual top-zip compartments, an interior zip pocket, a rear quick-access zip pocket, and a structured tan leatherette base.",
        metrics: [
          { label: "Dimensions", value: dimensions },
          { label: "Capacity", value: isHeritageWideTote ? 'Up to 15.6" Laptop & Bottle' : 'Tall 14" Carry · Laptop & Files' },
          { label: "Compartments", value: "2 Main Zips · Inner & Rear Zip" },
          { label: "Construction", value: "Woven Jacquard + Tan Leatherette" },
        ],
        details: [
          {
            title: dimensionsTitle,
            image: dimensionsImage,
            alt: `Product dimensions guide showing ${dimensions}`,
            text: `Measured proportions (${dimensions}) built for everyday office, travel, and carry-all use.`,
          },
          {
            title: "Dual Zip Interior",
            image: "/products/tote-open-detail.jpg",
            alt: "Open tote view showing golden finish dual zippers and inside zip pocket",
            text: "Two full-length top-zip main sections with an interior zip pocket for valuables.",
          },
          {
            title: "Rear Quick-Access Zip",
            image: backImage,
            alt: "Backside view showing exterior rear quick-access zip pocket",
            text: "Exterior rear zip pocket keeps keys, transit cards, and phone within immediate reach.",
          },
          {
            title: "Side Profile & Capacity",
            image: "/products/tote-side-detail.jpg",
            alt: "Side gusset profile showing generous depth and structured leatherette base",
            text: "Structured base gusset and twin leatherette shoulder straps balance weight comfortably.",
          },
        ],
      };
    }

    case "3-partition-tote":
      return {
        eyebrow: "Craft & Capacity",
        heading: "Three-Section Everyday Order",
        description:
          "Engineered with three dedicated compartments, a central zip divider, an exterior rear zip pocket, twin tan shoulder straps, and a structured tan leatherette base.",
        metrics: [
          { label: "Layout", value: "3 Dedicated Compartments" },
          { label: "Dividers & Pockets", value: "Central Zip + Rear Zip Pocket" },
          { label: "Carry", value: "Twin Tan Shoulder Straps" },
          { label: "Base & Body", value: "Woven Jacquard + Leatherette Base" },
        ],
        details: [
          {
            title: "3-Partition Interior",
            image: "/products/3pt-open-detail.jpg",
            alt: "Open top view showing 3 partitioned compartments and central zip divider",
            text: "Three full-width sections separate laptop/documents, cosmetics, and daily essentials cleanly.",
          },
          {
            title: "Rear Zip Pocket",
            image: "/products/3pt-back-detail.jpg",
            alt: "Backside view with exterior quick-access zip pocket",
            text: "Dedicated exterior zip pocket for effortless reach on the move.",
          },
          {
            title: "Tan Leatherette Base",
            image: "/products/3pt-bottom-detail.jpg",
            alt: "Bottom view showing reinforced tan leatherette base",
            text: "Wipe-clean structured leatherette base protects woven fibers from surface wear.",
          },
          {
            title: "Twin Shoulder Straps",
            image: "/products/3pt-straps-detail.jpg",
            alt: "Angled carry view showing twin tan shoulder straps",
            text: "Reinforced tan shoulder straps tailored for comfortable all-day over-the-shoulder carry.",
          },
        ],
      };

    case "sling-handbag":
      return {
        eyebrow: "Craft & Capacity",
        heading: "Convertible Shoulder & Crossbody Carry",
        description:
          "Pairs tan leatherette side panels with a detachable adjustable sling strap, double zip compartments, a quick-access rear pocket, and a wipe-clean leatherette base.",
        metrics: [
          { label: "Carry Style", value: "Shoulder & Detachable Sling" },
          { label: "Compartments", value: "Double Zip Main Layout" },
          { label: "Exterior Pocket", value: "Rear Quick-Access Zip" },
          { label: "Base & Trim", value: "Wipe-Clean Tan Leatherette" },
        ],
        details: [
          {
            title: "On-Shoulder Proportions",
            image: "/products/sling-model-detail.jpg",
            alt: "Model carrying AMBRÉ Sling Handbag showing everyday proportions",
            text: "Compact yet roomy proportions balanced for hands-free crossbody or shoulder wear.",
          },
          {
            title: "Double Zip Compartment",
            image: "/products/sling-open-detail.jpg",
            alt: "Open view showing double zip compartment and detachable sling strap hardware",
            text: "Two independent zip compartments keep phone, wallet, sunglasses, and keys neatly divided.",
          },
          {
            title: "Rear Quick-Access Zip",
            image: "/products/sling-back-detail.jpg",
            alt: "Backside view showing quick-access zip pocket",
            text: "Flush rear zip pocket keeps travel passes and everyday essentials secure yet accessible.",
          },
          {
            title: "Wipe-Clean Leather Base",
            image: "/products/sling-bottom-detail.jpg",
            alt: "Bottom detail showing structured wipe-clean leatherette base",
            text: "Reinforced tan leatherette base and side panels hold structure and wipe clean easily.",
          },
        ],
      };

    case "mini-duffle-sling":
      return {
        eyebrow: "Craft & Capacity",
        heading: "Compact Form, Double Zip Order",
        description:
          "Measuring 8.5 × 6 × 3 inches, the AMBRÉ Mini Duffle Sling pairs a structured espresso-piped envelope flap with two full-length zip compartments, a rear slip pocket, and an adjustable crossbody strap.",
        metrics: [
          { label: "Dimensions", value: '8.5" W × 6" H × 3" D' },
          { label: "Main Storage", value: "2 Full-Length Zip Compartments" },
          { label: "Closure & Pockets", value: "Envelope Flap + Rear Slip Pocket" },
          { label: "Strap", value: "Adjustable Crossbody Strap" },
        ],
        details: [
          {
            title: '8.5" × 6" × 3" Size Guide',
            image: "/products/duffle-dimensions-detail.jpg",
            alt: "Product size guide showing 8.5 inch width, 6 inch height, and 3 inch depth",
            text: 'Compact 8.5" × 6" × 3" footprint tailored for phone, pocket wallet, keys, and essentials.',
          },
          {
            title: "Double Zip Interior",
            image: "/products/duffle-open-detail.jpg",
            alt: "Open view showing double full-length zip compartments",
            text: "Two full-length zip chambers hidden cleanly beneath the magnetic envelope flap.",
          },
          {
            title: "3-Inch Twin-Zip Gusset",
            image: "/products/duffle-side-detail.jpg",
            alt: "Side view showing 3 inch gusset and twin golden zippers",
            text: "Structured 3-inch side gusset prevents crushing while maintaining a compact silhouette.",
          },
          {
            title: "Rear & Strap Buckle",
            image: "/products/duffle-back-detail.jpg",
            alt: "Backside view showing rear slip pocket and adjustable crossbody strap",
            text: "Quick-reach rear slip pocket paired with a buckle-adjustable crossbody strap.",
          },
        ],
      };

    case "pocket-wallet":
    default:
      return {
        eyebrow: "Craft & Capacity",
        heading: "Compact Form, Full Organization",
        description:
          "Pairs a zip-around coin and note compartment with a snap-tab interior holding 6 card slots and a clear ID window in a palm-sized profile.",
        metrics: [
          { label: "Card Storage", value: "6 Card Slots + Clear ID Window" },
          { label: "Cash & Coins", value: "Zip-Around Coin & Note Section" },
          { label: "Closure", value: "Snap-Tab + Perimeter Zipper" },
          { label: "Fit & Scale", value: "Palm-Sized Pocket Fit" },
        ],
        details: [
          {
            title: "6 Card Slots & ID Window",
            image: "/products/pocket-wallet-open-detail.jpg",
            alt: "Open pocket wallet showing 6 card slots, clear ID window, and snap closure",
            text: "Snap-tab card organizer opens flat to 6 dedicated card slots and 1 clear ID window.",
          },
          {
            title: "Pocket-Sized Fit",
            image: "/products/pocket-wallet-in-pocket-detail.jpg",
            alt: "Compact pocket wallet sliding easily into denim back pocket",
            text: "Slim proportions slide cleanly into jeans pockets, mini slings, and evening clutches.",
          },
          {
            title: "Everyday Compact Carry",
            image: "/products/pocket-wallet-in-hand-detail.jpg",
            alt: "Palm-sized zip-around woven jacquard pocket wallet in hand",
            text: "Lightweight woven jacquard body with perimeter zip security for coins and folded notes.",
          },
        ],
      };
  }
}
