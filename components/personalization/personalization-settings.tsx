'use client'

import { usePersonalization } from '@/contexts/personalization-context'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { Settings } from 'lucide-react'
import { useState } from 'react'

function SettingsContent() {
  const { preferences, toggleFeature, setEnergyBaseline } = usePersonalization()

  return (
    <div className="space-y-6">
      {/* Features Section */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold">Features</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="daily-quotes" className="text-sm cursor-pointer">
              Daily Quotes
            </Label>
            <Switch
              id="daily-quotes"
              checked={preferences.features.dailyQuotes}
              onCheckedChange={() => toggleFeature('dailyQuotes')}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="ai-insights" className="text-sm cursor-pointer">
              AI Insights
            </Label>
            <Switch
              id="ai-insights"
              checked={preferences.features.aiInsights}
              onCheckedChange={() => toggleFeature('aiInsights')}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="mood-tracker" className="text-sm cursor-pointer">
              Mood Tracker
            </Label>
            <Switch
              id="mood-tracker"
              checked={preferences.features.moodTracker}
              onCheckedChange={() => toggleFeature('moodTracker')}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="energy-predictions" className="text-sm cursor-pointer">
              Energy Predictions
            </Label>
            <Switch
              id="energy-predictions"
              checked={preferences.features.energyPredictions}
              onCheckedChange={() => toggleFeature('energyPredictions')}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="music-suggestions" className="text-sm cursor-pointer">
              Music Suggestions
            </Label>
            <Switch
              id="music-suggestions"
              checked={preferences.features.musicSuggestions}
              onCheckedChange={() => toggleFeature('musicSuggestions')}
            />
          </div>
        </div>
      </div>

      {/* Energy Settings Section */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold">Energy Settings</h3>
        <div className="space-y-3">
          <Label htmlFor="energy-baseline" className="text-sm">
            Comfortable Temperature: {preferences.energyBaseline}°C
          </Label>
          <Slider
            id="energy-baseline"
            min={15}
            max={25}
            step={1}
            value={[preferences.energyBaseline]}
            onValueChange={(value) => setEnergyBaseline(value[0])}
            className="w-full"
          />
          <p className="text-xs text-muted-foreground">
            Set your preferred baseline temperature for energy usage calculations
          </p>
        </div>
      </div>
    </div>
  )
}

interface PersonalizationSettingsProps {
  isMobile?: boolean
}

export function PersonalizationSettings({ isMobile }: PersonalizationSettingsProps) {
  const [open, setOpen] = useState(false)

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>
          <Button variant="outline" size="icon">
            <Settings className="h-4 w-4" />
            <span className="sr-only">Settings</span>
          </Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Personalization Settings</DrawerTitle>
            <DrawerDescription>
              Customize your weather dashboard experience
            </DrawerDescription>
          </DrawerHeader>
          <div className="px-4 pb-4">
            <SettingsContent />
          </div>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="outline">Close</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon">
          <Settings className="h-4 w-4" />
          <span className="sr-only">Settings</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Personalization Settings</DialogTitle>
          <DialogDescription>
            Customize your weather dashboard experience
          </DialogDescription>
        </DialogHeader>
        <SettingsContent />
      </DialogContent>
    </Dialog>
  )
}
