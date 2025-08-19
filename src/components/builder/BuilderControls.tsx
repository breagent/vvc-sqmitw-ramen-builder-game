'use client';

import { FC, useState } from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Icon from '@/components/ui/Icon';
import { RamenBowl } from '@/lib/types';
import { validateBowl } from '@/lib/game-utils';

interface BuilderControlsProps {
  bowl: Partial<RamenBowl>;
  onSave: (name: string, description: string) => void;
  onClear: () => void;
  onRandomize: () => void;
  points?: number;
}

const BuilderControls: FC<BuilderControlsProps> = ({
  bowl,
  onSave,
  onClear,
  onRandomize,
  points = 0
}) => {
  const [bowlName, setBowlName] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<{ name?: string; description?: string }>({});
  const [isSaving, setIsSaving] = useState(false);
  
  const canSave = validateBowl(bowl);
  
  const handleSave = async () => {
    const newErrors: typeof errors = {};
    
    if (!bowlName.trim()) {
      newErrors.name = 'Please name your creation!';
    }
    if (!description.trim()) {
      newErrors.description = 'Add a description to inspire others!';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSaving(true);
    setErrors({});
    
    try {
      await onSave(bowlName.trim(), description.trim());
      setBowlName('');
      setDescription('');
    } finally {
      setIsSaving(false);
    }
  };
  
  return (
    <div className="bg-white rounded-xl border-2 border-[#F4A261] p-6 space-y-4">
      {/* Points Display */}
      {points > 0 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="flex items-center justify-between bg-gradient-to-r from-[#F4A261] to-[#E76F51] text-white rounded-lg p-3"
        >
          <span className="font-semibold">Potential Points:</span>
          <motion.span
            key={points}
            initial={{ scale: 1.5 }}
            animate={{ scale: 1 }}
            className="text-2xl font-bold"
          >
            {points}
          </motion.span>
        </motion.div>
      )}
      
      {/* Name & Description */}
      {canSave && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="space-y-3"
        >
          <Input
            label="Name Your Masterpiece"
            placeholder="e.g., Midnight Miso Madness"
            value={bowlName}
            onChange={(e) => {
              setBowlName(e.target.value);
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            error={errors.name}
          />
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Describe Your Creation
            </label>
            <textarea
              placeholder="What inspired this combination?"
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) setErrors({ ...errors, description: undefined });
              }}
              className={`w-full px-4 py-2 border-2 rounded-lg transition-all duration-200 
                focus:outline-none focus:ring-2 focus:ring-offset-2 min-h-[80px]
                ${errors.description 
                  ? 'border-red-500 focus:ring-red-500' 
                  : 'border-gray-300 focus:border-[#F4A261] focus:ring-[#F4A261]'
                }`}
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description}</p>
            )}
          </div>
        </motion.div>
      )}
      
      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          onClick={onRandomize}
          variant="secondary"
          className="flex items-center justify-center gap-2"
        >
          <Icon name="Shuffle" size={20} />
          Surprise Me!
        </Button>
        
        <Button
          onClick={onClear}
          variant="ghost"
          className="flex items-center justify-center gap-2"
        >
          <Icon name="RotateCcw" size={20} />
          Start Over
        </Button>
      </div>
      
      {/* Save Button */}
      {canSave && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Button
            onClick={handleSave}
            variant="gameAction"
            className="w-full"
            disabled={isSaving}
            isLoading={isSaving}
          >
            {isSaving ? 'Saving...' : 'Complete Bowl'}
          </Button>
        </motion.div>
      )}
      
      {/* Helper Text */}
      {!canSave && (
        <div className="text-center text-sm text-gray-500 py-2">
          <p>Add a broth, noodles, and at least one topping to complete your bowl!</p>
        </div>
      )}
    </div>
  );
};

export default BuilderControls;