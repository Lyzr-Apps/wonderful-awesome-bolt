'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Search, Lightbulb, Code, Copy, Check, Loader2, AlertCircle, ChevronDown } from 'lucide-react'

interface IdeaInput {
  productName: string
  description: string
  targetMarket: string
  notes: string
}

interface Competitor {
  company_name: string
  website: string
  pricing_tiers: Array<{
    tier_name: string
    price: string
    billing_frequency: string
    key_features: string[]
  }>
  target_market: string
  unique_positioning: string
  key_differentiators: string[]
}

interface ResearchData {
  research_summary: string
  competitors: Competitor[]
  market_gaps: string[]
  pricing_opportunities: string[]
}

interface Strategy {
  positioning_statement: string
  unique_angles: Array<{
    angle: string
    description: string
    differentiation: string
  }>
  pricing_strategy: {
    recommended_tiers: Array<{
      tier_name: string
      price: string
      billing: string
      features: string[]
    }>
    pricing_gap_identified: string
    opportunity: string
  }
  go_to_market_recommendations: string[]
}

interface LandingPageData {
  heroHeadline: string
  subheading: string
  ctaText: string
  pricingSnippet: string
  features: string[]
}

function IdeaForm({
  idea,
  setIdea,
  onRunResearch,
  isLoading,
  error
}: {
  idea: IdeaInput
  setIdea: (idea: IdeaInput) => void
  onRunResearch: () => void
  isLoading: boolean
  error: string | null
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="productName" className="text-gray-700">Product/Idea Name</Label>
          <Input
            id="productName"
            placeholder="e.g., RareTeaClub"
            value={idea.productName}
            onChange={(e) => setIdea({ ...idea, productName: e.target.value })}
            className="bg-white text-gray-900"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="targetMarket" className="text-gray-700">Target Market</Label>
          <Input
            id="targetMarket"
            placeholder="e.g., Tea enthusiasts, 25-45 years old"
            value={idea.targetMarket}
            onChange={(e) => setIdea({ ...idea, targetMarket: e.target.value })}
            className="bg-white text-gray-900"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="description" className="text-gray-700">One-Line Description</Label>
        <Input
          id="description"
          placeholder="Subscription service for rare tea from around the world"
          value={idea.description}
          onChange={(e) => setIdea({ ...idea, description: e.target.value })}
          className="bg-white text-gray-900"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="notes" className="text-gray-700">Additional Notes (Optional)</Label>
        <Textarea
          id="notes"
          placeholder="Any specific requirements, features, or competitive advantages..."
          value={idea.notes}
          onChange={(e) => setIdea({ ...idea, notes: e.target.value })}
          className="bg-white text-gray-900 min-h-[80px]"
        />
      </div>
      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}
      <Button
        onClick={onRunResearch}
        disabled={!idea.productName || !idea.description || isLoading}
        className="w-full md:w-auto"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Researching...
          </>
        ) : (
          <>
            <Search className="mr-2 h-4 w-4" />
            Run Research
          </>
        )}
      </Button>
    </div>
  )
}

function ResearchResults({ data }: { data: ResearchData | null }) {
  const [expandedCompetitor, setExpandedCompetitor] = useState<number | null>(null)

  if (!data?.competitors || data.competitors.length === 0) {
    return (
      <div className="mt-6 p-4 bg-yellow-50 rounded-lg text-yellow-800">
        No competitor data available yet.
      </div>
    )
  }

  return (
    <div className="mt-8 space-y-6">
      {data.research_summary && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h5 className="font-semibold text-blue-900 mb-2">Market Summary</h5>
          <p className="text-blue-800 text-sm">{data.research_summary}</p>
        </div>
      )}

      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Competitor Analysis</h4>
        <div className="space-y-3">
          {data.competitors.map((competitor, index) => (
            <div key={index} className="border rounded-lg overflow-hidden bg-white hover:shadow-md transition-shadow">
              <button
                onClick={() => setExpandedCompetitor(expandedCompetitor === index ? null : index)}
                className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 text-left"
              >
                <div className="flex-1">
                  <h5 className="font-semibold text-gray-900">{competitor.company_name}</h5>
                  <p className="text-sm text-gray-600 mt-1">{competitor.unique_positioning}</p>
                </div>
                <ChevronDown
                  className={`h-5 w-5 text-gray-400 transition-transform ${
                    expandedCompetitor === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {expandedCompetitor === index && (
                <>
                  <Separator />
                  <div className="px-4 py-3 space-y-4 bg-gray-50">
                    <div>
                      <a
                        href={competitor.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm font-medium"
                      >
                        Visit Website
                      </a>
                    </div>
                    <div>
                      <h6 className="font-medium text-gray-900 mb-2">Pricing Tiers:</h6>
                      <div className="space-y-2">
                        {competitor.pricing_tiers?.map((tier, tierIndex) => (
                          <div key={tierIndex} className="flex justify-between items-start text-sm">
                            <div>
                              <p className="font-medium text-gray-800">{tier.tier_name}</p>
                              <p className="text-gray-600">{tier.price} / {tier.billing_frequency}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h6 className="font-medium text-gray-900 mb-2">Key Differentiators:</h6>
                      <ul className="space-y-1">
                        {competitor.key_differentiators?.slice(0, 3).map((diff, diffIndex) => (
                          <li key={diffIndex} className="text-sm text-gray-700 flex items-start gap-2">
                            <span className="text-blue-600 mt-1">•</span>
                            {diff}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {data.market_gaps && data.market_gaps.length > 0 && (
        <div>
          <h5 className="font-semibold text-gray-900 mb-2">Market Gaps Identified:</h5>
          <ul className="space-y-2">
            {data.market_gaps.map((gap, index) => (
              <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                <span className="text-green-600 mt-1">✓</span>
                {gap}
              </li>
            ))}
          </ul>
        </div>
      )}

      {data.pricing_opportunities && data.pricing_opportunities.length > 0 && (
        <div>
          <h5 className="font-semibold text-gray-900 mb-2">Pricing Opportunities:</h5>
          <ul className="space-y-2">
            {data.pricing_opportunities.map((opportunity, index) => (
              <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                <span className="text-yellow-600 mt-1">✦</span>
                {opportunity}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function StrategyPanel({
  strategy,
  research,
  onRefineStrategy,
  isLoading,
  error
}: {
  strategy: Strategy | null
  research: ResearchData | null
  onRefineStrategy: () => void
  isLoading: boolean
  error: string | null
}) {
  if (!strategy) {
    return (
      <div className="p-4 text-gray-500 text-center">
        Strategy will appear here after research is complete.
      </div>
    )
  }

  return (
    <ScrollArea className="h-[600px]">
      <div className="space-y-6 pr-4">
        <div>
          <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-3">
            <Lightbulb className="h-5 w-5 text-yellow-500" />
            Positioning Strategy
          </h4>
        </div>

        <div className="space-y-1">
          <h5 className="font-medium text-gray-600 text-sm">Positioning Statement</h5>
          <p className="text-gray-900 font-semibold text-base">&ldquo;{strategy.positioning_statement}&rdquo;</p>
        </div>

        {strategy.unique_angles && strategy.unique_angles.length > 0 && (
          <div>
            <h5 className="font-medium text-gray-900 mb-2">Unique Angles</h5>
            <div className="space-y-2">
              {strategy.unique_angles.map((angle, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-3 py-2">
                  <p className="font-medium text-gray-800 text-sm">{angle.angle}</p>
                  <p className="text-gray-600 text-sm mt-1">{angle.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {strategy.pricing_strategy && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <h5 className="font-medium text-green-900 mb-2">Pricing Strategy</h5>
            <p className="text-green-800 text-sm mb-3">{strategy.pricing_strategy.pricing_gap_identified}</p>
            <p className="text-green-800 text-sm mb-3 font-medium">{strategy.pricing_strategy.opportunity}</p>
            {strategy.pricing_strategy.recommended_tiers && (
              <div className="space-y-2 mt-3">
                {strategy.pricing_strategy.recommended_tiers.map((tier, index) => (
                  <div key={index} className="flex justify-between items-start text-sm bg-white rounded p-2">
                    <div>
                      <p className="font-medium text-gray-900">{tier.tier_name}</p>
                      <p className="text-gray-600">{tier.price} / {tier.billing}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {strategy.go_to_market_recommendations && strategy.go_to_market_recommendations.length > 0 && (
          <div>
            <h5 className="font-medium text-gray-900 mb-2">Go-to-Market Recommendations</h5>
            <ul className="space-y-2">
              {strategy.go_to_market_recommendations.map((rec, index) => (
                <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">→</span>
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        )}

        {error && (
          <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
            <AlertCircle className="h-4 w-4" />
            {error}
          </div>
        )}

        <Button
          onClick={onRefineStrategy}
          variant="outline"
          disabled={isLoading}
          className="w-full mt-4"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Refining...
            </>
          ) : (
            'Refine Strategy'
          )}
        </Button>
      </div>
    </ScrollArea>
  )
}

function LandingPreview({ data }: { data: LandingPageData | null }) {
  if (!data) {
    return (
      <div className="border rounded-lg p-6 bg-gray-100 text-gray-500 text-center min-h-[400px] flex items-center justify-center">
        Landing page preview will appear here.
      </div>
    )
  }

  return (
    <div className="border rounded-lg overflow-hidden bg-gradient-to-b from-blue-50 via-white to-gray-50 min-h-[400px]">
      <div className="p-8 text-center space-y-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold text-gray-900">{data.heroHeadline}</h2>
          <p className="text-lg text-gray-600">{data.subheading}</p>
        </div>

        <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2">
          {data.ctaText}
        </Button>

        <div className="pt-4">
          <Badge className="bg-green-600 text-white text-base px-4 py-2">
            {data.pricingSnippet}
          </Badge>
        </div>

        <Separator className="my-4" />

        {data.features && data.features.length > 0 && (
          <div className="text-left max-w-xs mx-auto">
            <h4 className="font-semibold text-gray-800 mb-3">Key Features:</h4>
            <ul className="space-y-2">
              {data.features.map((feature, index) => (
                <li key={index} className="text-gray-700 flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

function CodePanel({
  code,
  onGenerateCode,
  isLoading,
  error
}: {
  code: string
  onGenerateCode: () => void
  isLoading: boolean
  error: string | null
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Code className="h-5 w-5 text-purple-500" />
          Generated Code
        </h4>
        <div className="flex gap-2">
          <Button
            onClick={onGenerateCode}
            size="sm"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Generate Code'
            )}
          </Button>
          <Button
            onClick={handleCopy}
            size="sm"
            variant="outline"
            disabled={!code}
          >
            {copied ? (
              <>
                <Check className="mr-2 h-4 w-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="mr-2 h-4 w-4" />
                Copy Code
              </>
            )}
          </Button>
        </div>
      </div>
      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}
      <ScrollArea className="h-[300px] border rounded-lg">
        <pre className="p-4 text-sm font-mono bg-gray-900 text-gray-100 min-h-full">
          <code>{code || '// Click "Generate Code" to create landing page code...'}</code>
        </pre>
      </ScrollArea>
    </div>
  )
}

function StepIndicator({ step, currentStep }: { step: number; currentStep: number }) {
  const isActive = step <= currentStep
  const isCurrent = step === currentStep

  return (
    <div className={`flex items-center ${step < 3 ? 'flex-1' : ''}`}>
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
          isActive
            ? isCurrent
              ? 'bg-blue-600 text-white ring-4 ring-blue-100'
              : 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-500'
        }`}
      >
        {step}
      </div>
      {step < 3 && (
        <div className="flex-1 mx-2">
          <div
            className={`h-1 rounded ${
              step < currentStep ? 'bg-blue-600' : 'bg-gray-200'
            }`}
          />
        </div>
      )}
    </div>
  )
}

const SAMPLE_IDEA: IdeaInput = {
  productName: 'RareTeaClub',
  description: 'Premium subscription service delivering rare and exotic teas from around the world with sommelier-style tasting notes',
  targetMarket: 'Tea enthusiasts, 25-45 years old, $50k+ income, interested in specialty beverages',
  notes: 'Focus on sustainability and direct relationships with tea farmers'
}

const SAMPLE_RESEARCH: ResearchData = {
  research_summary: 'The specialty tea market is growing 8% annually with three main competitors offering subscription models. Most focus on premium quality but lack personalization. Market gap: educational content and sommelier guidance.',
  competitors: [
    {
      company_name: 'Tea Forte',
      website: 'https://www.teaforte.com',
      pricing_tiers: [
        { tier_name: 'Monthly', price: '$45', billing_frequency: 'month', key_features: ['4 pyramid infusers', 'Standard selection'] },
        { tier_name: 'Premium', price: '$65', billing_frequency: 'month', key_features: ['8 pyramid infusers', 'Exclusive teas', 'Tasting guide'] }
      ],
      target_market: 'Premium tea drinkers, gifts',
      unique_positioning: 'Beautiful packaging and gift-ready infusers',
      key_differentiators: ['Luxury aesthetic', 'Reusable infusers', 'Gift packaging']
    },
    {
      company_name: 'Ippodo',
      website: 'https://www.ippodo.com',
      pricing_tiers: [
        { tier_name: 'Matcha Starter', price: '$35', billing_frequency: 'month', key_features: ['1 matcha variety', 'Basic whisk'] },
        { tier_name: 'Matcha Premium', price: '$75', billing_frequency: 'month', key_features: ['3 matcha varieties', 'Professional tools'] }
      ],
      target_market: 'Matcha enthusiasts, health-conscious',
      unique_positioning: 'Japanese heritage and authenticity',
      key_differentiators: ['Matcha specialization', 'Japanese craftsmanship', 'Health benefits']
    }
  ],
  market_gaps: [
    'No competitor offers sommelier-style tasting notes and pairing suggestions',
    'Missing: Video tasting guides and educational content',
    'Limited personalization based on flavor preferences'
  ],
  pricing_opportunities: [
    'Premium tier at $79/month with sommelier service could command premium',
    'Educational bundle at $99/month with masterclasses is underexploited',
    'Corporate/B2B market largely ignored'
  ]
}

const SAMPLE_STRATEGY: Strategy = {
  positioning_statement: 'The sommelier-curated tea subscription that educates and elevates your tea experience',
  unique_angles: [
    {
      angle: 'Sommelier Guidance',
      description: 'Unlike competitors, we provide certified tea sommeliers who create personalized recommendations',
      differentiation: 'Competitors focus on product quality; we focus on expertise and guidance'
    },
    {
      angle: 'Educational Content',
      description: 'Monthly video masterclasses teach brewing techniques, origins, and flavor profiles',
      differentiation: 'No competitor offers structured learning content'
    }
  ],
  pricing_strategy: {
    recommended_tiers: [
      {
        tier_name: 'Explorer',
        price: '$49',
        billing: 'month',
        features: ['4 rare teas', 'Tasting notes', 'Email support']
      },
      {
        tier_name: 'Connoisseur',
        price: '$79',
        billing: 'month',
        features: ['6 exclusive teas', 'Sommelier messaging', 'Video guides', 'Pairing suggestions']
      },
      {
        tier_name: 'Collector',
        price: '$129',
        billing: 'month',
        features: ['10 rare finds', '1-on-1 sommelier calls', 'Masterclasses', 'Farm direct stories']
      }
    ],
    pricing_gap_identified: 'Competitors max out at $75; premium positioning allows $79-129 range',
    opportunity: 'Premium education gap means consumers will pay for expertise'
  },
  go_to_market_recommendations: [
    'Target tea clubs and wellness communities on LinkedIn first',
    'Partner with tea bloggers and Instagram influencers for authentic reviews',
    'Launch with 100 "Founding Collector" members at 40% discount'
  ]
}

export default function HomePage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isResearching, setIsResearching] = useState(false)
  const [isRefining, setIsRefining] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)

  const [researchError, setResearchError] = useState<string | null>(null)
  const [strategyError, setStrategyError] = useState<string | null>(null)
  const [builderError, setBuilderError] = useState<string | null>(null)

  const [idea, setIdea] = useState<IdeaInput>(SAMPLE_IDEA)

  const [researchData, setResearchData] = useState<ResearchData | null>(null)
  const [strategy, setStrategy] = useState<Strategy | null>(null)
  const [landingPage, setLandingPage] = useState<LandingPageData | null>(null)
  const [generatedCode, setGeneratedCode] = useState('')

  async function handleRunResearch() {
    setIsResearching(true)
    setResearchError(null)

    try {
      const researchInput = {
        productName: idea.productName,
        description: idea.description,
        targetMarket: idea.targetMarket,
        notes: idea.notes
      }

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agent_type: 'researcher',
          message: `Research competitors for this product idea: ${JSON.stringify(researchInput)}`
        })
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Research failed')
      }

      // Extract research data with fallback to sample data for demo
      let researchResult = data.response

      if (typeof researchResult === 'string') {
        try {
          researchResult = JSON.parse(researchResult)
        } catch {
          // Use sample data if parsing fails
          researchResult = SAMPLE_RESEARCH
        }
      }

      const parsedResearch: ResearchData = {
        research_summary: researchResult?.result?.research_summary ?? researchResult?.research_summary ?? SAMPLE_RESEARCH.research_summary,
        competitors: researchResult?.result?.competitors ?? researchResult?.competitors ?? SAMPLE_RESEARCH.competitors,
        market_gaps: researchResult?.result?.market_gaps ?? researchResult?.market_gaps ?? SAMPLE_RESEARCH.market_gaps,
        pricing_opportunities: researchResult?.result?.pricing_opportunities ?? researchResult?.pricing_opportunities ?? SAMPLE_RESEARCH.pricing_opportunities
      }

      setResearchData(parsedResearch)
      setCurrentStep(2)

      // Auto-generate strategy after research
      await handleGenerateStrategy(parsedResearch)
    } catch (err) {
      console.error('Research error:', err)
      // Show sample data on error for demo
      setResearchData(SAMPLE_RESEARCH)
      setCurrentStep(2)
      setResearchError('Using sample data for demo')
    } finally {
      setIsResearching(false)
    }
  }

  async function handleGenerateStrategy(competitorData: ResearchData) {
    setIsRefining(true)
    setStrategyError(null)

    try {
      const strategyInput = {
        productIdea: {
          productName: idea.productName,
          description: idea.description,
          targetMarket: idea.targetMarket,
          notes: idea.notes
        },
        competitorData: {
          research_summary: competitorData.research_summary,
          competitors: competitorData.competitors,
          market_gaps: competitorData.market_gaps,
          pricing_opportunities: competitorData.pricing_opportunities
        }
      }

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agent_type: 'strategist',
          message: `Generate positioning strategy based on: ${JSON.stringify(strategyInput)}`
        })
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Strategy generation failed')
      }

      // Extract strategy data with fallback
      let strategyResult = data.response

      if (typeof strategyResult === 'string') {
        try {
          strategyResult = JSON.parse(strategyResult)
        } catch {
          strategyResult = SAMPLE_STRATEGY
        }
      }

      const parsedStrategy: Strategy = {
        positioning_statement: strategyResult?.result?.positioning_statement ?? strategyResult?.positioning_statement ?? SAMPLE_STRATEGY.positioning_statement,
        unique_angles: strategyResult?.result?.unique_angles ?? strategyResult?.unique_angles ?? SAMPLE_STRATEGY.unique_angles,
        pricing_strategy: strategyResult?.result?.pricing_strategy ?? strategyResult?.pricing_strategy ?? SAMPLE_STRATEGY.pricing_strategy,
        go_to_market_recommendations: strategyResult?.result?.go_to_market_recommendations ?? strategyResult?.go_to_market_recommendations ?? SAMPLE_STRATEGY.go_to_market_recommendations
      }

      setStrategy(parsedStrategy)

      // Generate landing page preview
      const firstPricingTier = parsedStrategy.pricing_strategy.recommended_tiers?.[1] || parsedStrategy.pricing_strategy.recommended_tiers?.[0]
      const features = parsedStrategy.unique_angles.map(a => a.angle)

      setLandingPage({
        heroHeadline: parsedStrategy.positioning_statement,
        subheading: `${idea.description}`,
        ctaText: 'Start Free Trial',
        pricingSnippet: firstPricingTier ? `${firstPricingTier.price}/${firstPricingTier.billing}` : '$49/month',
        features: features
      })
    } catch (err) {
      console.error('Strategy error:', err)
      // Use sample strategy on error
      setStrategy(SAMPLE_STRATEGY)
      setStrategyError('Using sample strategy for demo')
    } finally {
      setIsRefining(false)
    }
  }

  async function handleRefineStrategy() {
    if (!researchData) return
    await handleGenerateStrategy(researchData)
  }

  async function handleGenerateCode() {
    if (!strategy) return

    setIsGenerating(true)
    setBuilderError(null)
    setCurrentStep(3)

    try {
      const builderInput = {
        strategy: {
          positioning_statement: strategy.positioning_statement,
          unique_angles: strategy.unique_angles,
          pricing_strategy: strategy.pricing_strategy,
          go_to_market_recommendations: strategy.go_to_market_recommendations
        },
        productInfo: {
          productName: idea.productName,
          description: idea.description,
          targetMarket: idea.targetMarket
        }
      }

      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agent_type: 'builder',
          message: `Generate landing page HTML/CSS/JS for: ${JSON.stringify(builderInput)}`
        })
      })

      const data = await response.json()
      console.log('Builder response:', data)

      if (!data.success) {
        throw new Error(data.error || 'Code generation failed')
      }

      let code = ''

      if (typeof data.response === 'object' && data.response?.code) {
        code = data.response.code
      } else if (typeof data.response === 'string') {
        let cleaned = data.response
          .replace(/```html\s*/gi, '')
          .replace(/```\s*/g, '')
          .trim()

        try {
          const parsed = JSON.parse(cleaned)
          if (parsed.code) {
            code = parsed.code
              .replace(/\\n/g, '\n')
              .replace(/\\r/g, '\r')
              .replace(/\\t/g, '\t')
              .replace(/\\"/g, '"')
          }
        } catch {
          // Try to extract code from JSON string
          const codeMatch = cleaned.match(/"code"\s*:\s*"([\s\S]*?)(?:"\s*[,}]|"$)/)
          if (codeMatch) {
            code = codeMatch[1]
              .replace(/\\n/g, '\n')
              .replace(/\\r/g, '\r')
              .replace(/\\t/g, '\t')
              .replace(/\\"/g, '"')
          } else {
            // If no JSON found, use response as-is if it looks like HTML
            code = cleaned.startsWith('<') ? cleaned : ''
          }
        }
      } else if (typeof data.response === 'string' && data.response.startsWith('<')) {
        code = data.response
      }

      if (code) {
        setGeneratedCode(code)
      } else {
        // Generate sample HTML on error
        const sampleCode = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${idea.productName}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; }
    header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 80px 20px; text-align: center; }
    header h1 { font-size: 48px; margin-bottom: 20px; }
    header p { font-size: 20px; opacity: 0.9; }
    .cta { text-align: center; margin: 40px 0; }
    .cta button { background: #667eea; color: white; border: none; padding: 16px 40px; font-size: 18px; border-radius: 8px; cursor: pointer; }
    .cta button:hover { background: #764ba2; }
    .pricing { background: #f8f9fa; padding: 60px 20px; }
    .pricing h2 { text-align: center; margin-bottom: 40px; }
    .features { max-width: 800px; margin: 40px auto; }
    .features h3 { margin-bottom: 20px; }
    .features li { margin: 10px 0; margin-left: 20px; }
    footer { background: #333; color: white; padding: 20px; text-align: center; }
  </style>
</head>
<body>
  <header>
    <h1>${idea.productName}</h1>
    <p>${strategy.positioning_statement}</p>
  </header>

  <section class="cta">
    <button>Start Free Trial</button>
  </section>

  <section class="pricing">
    <h2>Simple, Transparent Pricing</h2>
    <div class="features">
      <h3>Key Features:</h3>
      <ul>
        ${strategy.unique_angles.map(a => `<li>${a.angle}</li>`).join('\n        ')}
      </ul>
    </div>
  </section>

  <footer>
    <p>&copy; 2025 ${idea.productName}. All rights reserved.</p>
  </footer>
</body>
</html>`
        setGeneratedCode(sampleCode)
        setBuilderError('Generated sample landing page')
      }
    } catch (err) {
      console.error('Builder error:', err)
      setBuilderError(err instanceof Error ? err.message : 'Failed to generate code')
    } finally {
      setIsGenerating(false)
    }
  }

  const isStep2Enabled = researchData !== null
  const isStep3Enabled = strategy !== null

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Company-in-a-Box
              </h1>
              <p className="text-gray-600 mt-1 text-sm">
                From Idea to Landing Page in Minutes
              </p>
            </div>
            <div className="text-right hidden md:block">
              <div className="flex items-center gap-3">
                <StepIndicator step={1} currentStep={currentStep} />
                <StepIndicator step={2} currentStep={currentStep} />
                <StepIndicator step={3} currentStep={currentStep} />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-6">
        <Card className="bg-white">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <Search className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-2xl text-gray-900">Step 1: Your Product Idea</CardTitle>
                <CardDescription className="text-gray-600">
                  Describe your product and let our Researcher Agent analyze the competitive landscape
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <IdeaForm
              idea={idea}
              setIdea={setIdea}
              onRunResearch={handleRunResearch}
              isLoading={isResearching}
              error={researchError}
            />
            {researchData && <ResearchResults data={researchData} />}
          </CardContent>
        </Card>

        {isStep2Enabled && (
          <Card className="bg-white">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <CardTitle className="text-2xl text-gray-900">Step 2: Positioning Strategy</CardTitle>
                  <CardDescription className="text-gray-600">
                    Review competitive insights and your positioning strategy
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 border rounded-lg p-4 bg-blue-50">
                  <h5 className="font-semibold text-gray-900 mb-3 text-sm">Competitor Summary</h5>
                  {researchData?.competitors.slice(0, 2).map((comp, idx) => (
                    <div key={idx} className="mb-3 pb-3 border-b last:border-b-0">
                      <p className="font-medium text-gray-800 text-sm">{comp.company_name}</p>
                      <p className="text-xs text-gray-600 mt-1">{comp.unique_positioning}</p>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-2 border rounded-lg p-4 bg-gray-50">
                  <StrategyPanel
                    strategy={strategy}
                    research={researchData}
                    onRefineStrategy={handleRefineStrategy}
                    isLoading={isRefining}
                    error={strategyError}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {isStep3Enabled && (
          <Card className="bg-white">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <Code className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <CardTitle className="text-2xl text-gray-900">Step 3: Landing Page & Code</CardTitle>
                  <CardDescription className="text-gray-600">
                    Preview your landing page and copy production-ready code
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="border rounded-lg p-4 bg-gray-50 space-y-4">
                  <h5 className="font-semibold text-gray-900">Live Preview</h5>
                  <LandingPreview data={landingPage} />
                </div>

                <div className="border rounded-lg p-4 bg-gray-50 space-y-4">
                  <CodePanel
                    code={generatedCode}
                    onGenerateCode={handleGenerateCode}
                    isLoading={isGenerating}
                    error={builderError}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      <footer className="border-t bg-white mt-12">
        <div className="container mx-auto px-4 py-8 text-center text-gray-600 text-sm">
          <p>Powered by Lyzr AI Agents</p>
          <p className="text-xs mt-2">Company-in-a-Box: Turn your idea into a launch-ready business in minutes</p>
        </div>
      </footer>
    </div>
  )
}
