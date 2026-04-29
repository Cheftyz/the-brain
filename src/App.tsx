import { Sidebar } from '@/components/Sidebar'
import { Header } from '@/components/Header'
import { Dashboard } from '@/modules/dashboard/Dashboard'
import { AIHub } from '@/modules/ai-hub/AIHub'
import { TwitchCenter } from '@/modules/twitch/TwitchCenter'
import { YouTube } from '@/modules/youtube/YouTube'
import { SportsBetting } from '@/modules/sports-betting/SportsBetting'
import { AmazonFBA } from '@/modules/amazon-fba/AmazonFBA'
import { WebScraper } from '@/modules/web-scraper/WebScraper'
import { LeadScraper } from '@/modules/lead-scraper/LeadScraper'
import { PCControl } from '@/modules/pc-control/PCControl'
import { Ventures } from '@/modules/ventures/Ventures'
import { Homework } from '@/modules/homework/Homework'
import { TaskPanel } from '@/components/TaskPanel'
import { SecurityGate } from '@/components/SecurityGate'
import { useBrainStore } from '@/store'

function App() {
  const store = useBrainStore()

  const renderModule = () => {
    switch (store.activeTab) {
      case 'dashboard': return <Dashboard agents={store.agents} />
      case 'ai-hub': return <AIHub team={store.team} />
      case 'twitch': return <TwitchCenter config={store.twitch} />
      case 'youtube': return <YouTube />
      case 'sports': return <SportsBetting plays={store.plays} />
      case 'amazon-fba': return <AmazonFBA />
      case 'web-scraper': return <WebScraper />
      case 'lead-scraper': return <LeadScraper />
      case 'pc-control': return <PCControl />
      case 'ventures': return <Ventures ventures={store.ventures} onToggleTask={store.toggleVentureTask} />
      case 'homework': return <Homework />
    }
  }

  return (
    <div className="h-full w-full flex bg-mesh">
      <Sidebar
        activeTab={store.activeTab}
        onTabChange={store.setActiveTab}
        collapsed={store.sidebarCollapsed}
        onToggleCollapse={() => store.setSidebarCollapsed(!store.sidebarCollapsed)}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Header activeTab={store.activeTab} />
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 flex flex-col min-w-0">
            {renderModule()}
          </div>
          <TaskPanel />
        </div>
      </div>
      <SecurityGate />
    </div>
  )
}

export default App
