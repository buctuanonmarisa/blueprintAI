import Anthropic from '@anthropic-ai/sdk';
import { config } from '../config/env.js';

const anthropic = new Anthropic({ apiKey: config.anthropicApiKey });

function isCreditError(err: unknown): boolean {
  if (err instanceof Error) {
    return (
      err.message.includes('credit balance is too low') ||
      err.message.includes('Your credit balance')
    );
  }
  return false;
}

function getMockAnalysisJSON(): string {
  const mock = {
    summary: {
      title: 'Sample E-Commerce Platform',
      objective:
        'Build a modern e-commerce platform enabling businesses to manage products, process orders, and deliver seamless customer experiences.',
      scope: [
        'User authentication and account management',
        'Product catalog with search and filtering',
        'Shopping cart and checkout flow',
        'Order management and tracking',
        'Admin dashboard for inventory and sales',
      ],
      outOfScope: [
        'Mobile native applications',
        'Third-party marketplace integrations',
        'Physical inventory management',
      ],
      stakeholders: [
        { name: 'Product Owner', role: 'Defines requirements and priorities' },
        { name: 'Development Team', role: 'Designs, builds, and tests the platform' },
        { name: 'End Users', role: 'Shop owners and customers using the platform' },
        { name: 'QA Engineers', role: 'Validates functionality and performance' },
      ],
      assumptions: [
        'Cloud infrastructure will be used for hosting',
        'Third-party payment gateway integration is available',
        'Team has prior experience with React and Node.js',
      ],
      risks: [
        {
          title: 'Scope Creep',
          likelihood: 'medium',
          impact: 'high',
          mitigation: 'Strict change management process and regular stakeholder reviews',
        },
        {
          title: 'Integration Delays',
          likelihood: 'low',
          impact: 'medium',
          mitigation: 'Early API contracts and mock services for parallel development',
        },
        {
          title: 'Performance Issues',
          likelihood: 'medium',
          impact: 'high',
          mitigation: 'Load testing before launch and scalable cloud architecture',
        },
      ],
    },
    workflow: {
      nodes: [
        { id: '1', label: 'Start', type: 'start' },
        { id: '2', label: 'User Visits Platform', type: 'process', description: 'Customer lands on the homepage' },
        { id: '3', label: 'Browse Products', type: 'process', description: 'User searches and filters product catalog' },
        { id: '4', label: 'Registered User?', type: 'decision', description: 'Check if user has an account' },
        { id: '5', label: 'Login / Register', type: 'process', description: 'User authenticates or creates an account' },
        { id: '6', label: 'Add to Cart', type: 'process', description: 'User selects items and adds to shopping cart' },
        { id: '7', label: 'Checkout', type: 'process', description: 'User reviews cart and enters shipping details' },
        { id: '8', label: 'Payment Processing', type: 'data', description: 'Payment gateway processes transaction' },
        { id: '9', label: 'Order Confirmed', type: 'process', description: 'Order is saved and confirmation email sent' },
        { id: '10', label: 'End', type: 'end' },
      ],
      edges: [
        { from: '1', to: '2' },
        { from: '2', to: '3' },
        { from: '3', to: '4' },
        { from: '4', to: '5', label: 'No' },
        { from: '4', to: '6', label: 'Yes' },
        { from: '5', to: '6' },
        { from: '6', to: '7' },
        { from: '7', to: '8' },
        { from: '8', to: '9' },
        { from: '9', to: '10' },
      ],
    },
    wireframes: [
      {
        name: 'Homepage',
        description: 'Landing page showcasing featured products and promotions',
        components: [
          { type: 'header', label: 'Site Header with Logo and Search' },
          { type: 'nav', label: 'Category Navigation Menu' },
          { type: 'hero', label: 'Promotional Banner' },
          { type: 'card', label: 'Featured Products Grid' },
          { type: 'footer', label: 'Site Footer with Links' },
        ],
      },
      {
        name: 'Product Listing',
        description: 'Searchable and filterable product catalog',
        components: [
          { type: 'header', label: 'Header with Search Bar' },
          { type: 'sidebar', label: 'Filter Panel (Category, Price, Rating)' },
          { type: 'card', label: 'Product Cards Grid' },
          { type: 'button', label: 'Load More / Pagination' },
        ],
      },
      {
        name: 'Shopping Cart',
        description: 'Cart review and quantity management',
        components: [
          { type: 'header', label: 'Page Header' },
          { type: 'table', label: 'Cart Items Table' },
          { type: 'form', label: 'Promo Code Input' },
          { type: 'card', label: 'Order Summary' },
          { type: 'button', label: 'Proceed to Checkout' },
        ],
      },
      {
        name: 'Checkout',
        description: 'Shipping information and payment',
        components: [
          { type: 'header', label: 'Checkout Header' },
          { type: 'form', label: 'Shipping Address Form' },
          { type: 'form', label: 'Payment Details Form' },
          { type: 'card', label: 'Order Review Summary' },
          { type: 'button', label: 'Place Order' },
        ],
      },
      {
        name: 'Admin Dashboard',
        description: 'Sales overview and inventory management for administrators',
        components: [
          { type: 'nav', label: 'Admin Sidebar Navigation' },
          { type: 'chart', label: 'Sales & Revenue Charts' },
          { type: 'table', label: 'Recent Orders Table' },
          { type: 'card', label: 'KPI Summary Cards' },
          { type: 'button', label: 'Export Reports' },
        ],
      },
    ],
    timeline: {
      hoursPerDay: 8,
      daysPerWeek: 5,
      milestones: [
        {
          name: 'Phase 1: Discovery & Design',
          color: '#6366f1',
          deliverables: [
            { name: 'Requirements gathering and stakeholder workshops', hours: 24 },
            { name: 'System architecture and database design', hours: 32 },
            { name: 'UI/UX wireframes and design system', hours: 40 },
          ],
        },
        {
          name: 'Phase 2: Core Development',
          color: '#8b5cf6',
          deliverables: [
            { name: 'Authentication and user management', hours: 40 },
            { name: 'Product catalog and search', hours: 56 },
            { name: 'Shopping cart and checkout', hours: 64 },
            { name: 'Payment gateway integration', hours: 32 },
          ],
        },
        {
          name: 'Phase 3: Admin & Operations',
          color: '#a78bfa',
          deliverables: [
            { name: 'Admin dashboard and reporting', hours: 48 },
            { name: 'Order management system', hours: 40 },
            { name: 'Email notification system', hours: 24 },
          ],
        },
        {
          name: 'Phase 4: Testing & Launch',
          color: '#c4b5fd',
          deliverables: [
            { name: 'QA testing and bug fixes', hours: 48 },
            { name: 'Performance and load testing', hours: 24 },
            { name: 'Deployment and go-live', hours: 16 },
          ],
        },
      ],
    },
  };
  return JSON.stringify(mock);
}

export async function streamAnalysis(
  systemPrompt: string,
  userPrompt: string,
  onChunk: (text: string) => void,
): Promise<string> {
  let fullText = '';

  try {
    const stream = anthropic.messages.stream({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 8192,
      system: systemPrompt,
      messages: [{ role: 'user', content: userPrompt }],
    });

    for await (const event of stream) {
      if (
        event.type === 'content_block_delta' &&
        event.delta.type === 'text_delta'
      ) {
        const chunk = event.delta.text;
        onChunk(chunk);
        fullText += chunk;
      }
    }

    return fullText;
  } catch (err) {
    if (isCreditError(err)) {
      const mock = getMockAnalysisJSON();
      onChunk(mock);
      return mock;
    }
    throw err;
  }
}
