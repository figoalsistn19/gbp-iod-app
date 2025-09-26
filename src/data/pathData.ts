// src/data/pathData.ts

export interface SankeyNode { id: string; }
export interface SankeyLink {
  source: string;
  target: string;
  value: number;
  // Dimensions for filtering
  device: 'Mobile' | 'Desktop';
  userType: 'New' | 'Returning';
}
export interface SankeyData { nodes: SankeyNode[]; links: SankeyLink[]; }

export const pathData: SankeyData = {
  nodes: [
    { "id": "Homepage" }, { "id": "Product Listing" }, { "id": "About Us" },
    { "id": "Product Page A" }, { "id": "Product Page B" }, { "id": "Add to Cart" },
    { "id": "Checkout" }, { "id": "Purchase Complete" }, { "id": "My Account" },
  ],
  links: [
    // --- Traffic for NEW Users ---
    { source: "Homepage", target: "Product Listing", value: 5000, device: 'Desktop', userType: 'New' },
    { source: "Homepage", target: "Product Listing", value: 3500, device: 'Mobile', userType: 'New' },
    { source: "Homepage", target: "About Us", value: 700, device: 'Desktop', userType: 'New' },
    { source: "Product Listing", target: "Product Page A", value: 2500, device: 'Desktop', userType: 'New' },
    { source: "Product Listing", target: "Product Page B", value: 2000, device: 'Desktop', userType: 'New' },
    { source: "Product Listing", target: "Product Page A", value: 1800, device: 'Mobile', userType: 'New' },
    { source: "Product Page A", target: "Add to Cart", value: 2300, device: 'Desktop', userType: 'New' },
    { source: "Product Page A", target: "Add to Cart", value: 1100, device: 'Mobile', userType: 'New' },
    { source: "Product Page B", target: "Add to Cart", value: 1900, device: 'Desktop', userType: 'New' },
    { source: "Add to Cart", target: "Checkout", value: 3900, device: 'Desktop', userType: 'New' },
    { source: "Add to Cart", target: "Checkout", value: 1000, device: 'Mobile', userType: 'New' },
    { source: "Checkout", target: "Purchase Complete", value: 3500, device: 'Desktop', userType: 'New' },
    { source: "Checkout", target: "Purchase Complete", value: 700, device: 'Mobile', userType: 'New' },

    // Path 1: A returning user who checks their account first.
    { source: "Homepage", target: "My Account", value: 1500, device: 'Desktop', userType: 'Returning' },
    { source: "My Account", target: "Product Listing", value: 1000, device: 'Desktop', userType: 'Returning' }, // This path is forward-flowing and safe.
    
    // Path 2: A returning user who browses directly.
    { source: "Homepage", target: "Product Listing", value: 2000, device: 'Desktop', userType: 'Returning' },
    { source: "Homepage", target: "Product Listing", value: 1200, device: 'Mobile', userType: 'Returning' },
    { source: "Product Listing", target: "Product Page A", value: 1800, device: 'Desktop', userType: 'Returning' },
    { source: "Product Listing", target: "Product Page B", value: 900, device: 'Mobile', userType: 'Returning' },
    { source: "Product Page A", target: "Add to Cart", value: 1600, device: 'Desktop', userType: 'Returning' },
    { source: "Product Page B", target: "Add to Cart", value: 500, device: 'Mobile', userType: 'Returning' },
    { source: "Add to Cart", target: "Checkout", value: 2000, device: 'Desktop', userType: 'Returning' },
    { source: "Add to Cart", target: 'Checkout', value: 300, device: 'Mobile', userType: 'Returning' },
    { source: "Checkout", target: "Purchase Complete", value: 2200, device: 'Desktop', userType: 'Returning' },
    { source: "Checkout", target: "Purchase Complete", value: 250, device: 'Mobile', userType: 'Returning' }
  ]
};