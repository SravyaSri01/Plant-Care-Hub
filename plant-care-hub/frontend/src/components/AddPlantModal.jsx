import React, { useState, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Leaf, Upload, Loader, CheckCircle, AlertCircle, ToggleLeft, ToggleRight, Camera, Edit3 } from 'lucide-react';
import api from '../utils/api';
import axios from 'axios';

const MODES = { MANUAL: 'manual', IMAGE: 'image' };

export default function AddPlantModal({ onClose, onAdd }) {
  const { t } = useTranslation();
  const [mode, setMode] = useState(MODES.MANUAL);
  const [form, setForm] = useState({ name: '', species: '', waterLevel: 50, sunlight: 60, imageUrl: '', notes: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  // Image identification state
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [identifying, setIdentifying] = useState(false);
  const [identified, setIdentified] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef();

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  // Handle image drop/select
  const handleImageFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setIdentified(null);
    setError('');
  };

  const onDrop = useCallback((e) => {
    e.preventDefault(); setDragOver(false);
    handleImageFile(e.dataTransfer.files[0]);
  }, []);

  // Identify plant via backend
  const handleIdentify = async () => {
    if (!imageFile) { setError('Please upload an image first'); return; }
    setIdentifying(true); setError('');
    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      const res = await axios.post('/api/plants/identify', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      const data = res.data.data;
      setIdentified(data);
      // Auto-fill form fields
      setForm(f => ({
        ...f,
        name: data.name || f.name,
        species: data.species || f.species,
        waterLevel: data.waterLevel ?? f.waterLevel,
        sunlight: data.sunlight ?? f.sunlight,
        imageUrl: data.imageUrl || f.imageUrl,
        notes: data.notes || f.notes,
      }));
    } catch (e) {
      setError(e.response?.data?.message || e.message || 'Identification failed');
    } finally {
      setIdentifying(false);
    }
  };

  // Save plant
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.species.trim()) {
      setError('Plant name and species are required'); return;
    }
    setLoading(true); setError('');
    try {
      const res = await api.post('/plants', { ...form, waterLevel: Number(form.waterLevel), sunlight: Number(form.sunlight) });
      onAdd(res.data);
      onClose();
    } catch (err) {
      setError(err.message || t('addPlant.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-stone-100 sticky top-0 bg-white z-10">
          <div className="flex items-center gap-2">
            <Leaf size={18} className="text-emerald-700" />
            <h2 className="font-display font-semibold text-stone-800">{t('addPlant.title')}</h2>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-stone-100 rounded-lg transition-colors"><X size={18} /></button>
        </div>

        {/* Mode Toggle */}
        <div className="px-5 pt-4">
          <div className="flex rounded-xl overflow-hidden border border-stone-200 p-1 gap-1 bg-stone-50">
            <button
              onClick={() => setMode(MODES.MANUAL)}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-medium transition-all ${mode === MODES.MANUAL ? 'bg-emerald-700 text-white shadow-sm' : 'text-stone-600 hover:text-stone-800'}`}
            >
              <Edit3 size={14} /> Enter Details Manually
            </button>
            <button
              onClick={() => setMode(MODES.IMAGE)}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-medium transition-all ${mode === MODES.IMAGE ? 'bg-emerald-700 text-white shadow-sm' : 'text-stone-600 hover:text-stone-800'}`}
            >
              <Camera size={14} /> Upload Image
            </button>
          </div>
        </div>

        <div className="p-5 space-y-4">
          {/* IMAGE IDENTIFICATION MODE */}
          {mode === MODES.IMAGE && (
            <div className="space-y-4">
              {/* Dropzone */}
              <div
                onDrop={onDrop}
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onClick={() => !imagePreview && fileRef.current.click()}
                className={`relative border-2 border-dashed rounded-2xl transition-all duration-200 cursor-pointer ${dragOver ? 'border-emerald-500 bg-emerald-50 scale-[1.01]' : 'border-stone-200 hover:border-emerald-300 hover:bg-stone-50'} ${imagePreview ? 'cursor-default' : ''}`}
              >
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => handleImageFile(e.target.files[0])} />
                {imagePreview ? (
                  <div className="relative">
                    <img src={imagePreview} alt="Plant" className="w-full h-48 object-cover rounded-2xl" />
                    <button
                      onClick={e => { e.stopPropagation(); setImageFile(null); setImagePreview(''); setIdentified(null); }}
                      className="absolute top-2 right-2 bg-white shadow rounded-full p-1.5 hover:bg-red-50 transition-colors"
                    ><X size={14} className="text-stone-500" /></button>
                    {identified && (
                      <div className="absolute bottom-2 left-2 bg-emerald-700 text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
                        <CheckCircle size={11} /> {identified.confidence}% match
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="py-10 flex flex-col items-center gap-3">
                    <div className="bg-emerald-50 p-4 rounded-2xl"><Upload size={24} className="text-emerald-600" /></div>
                    <div className="text-center">
                      <p className="font-medium text-stone-700 text-sm">Drag & drop a plant photo</p>
                      <p className="text-xs text-stone-400 mt-1">or click to browse · JPG, PNG up to 5MB</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Identify button */}
              {imagePreview && !identified && (
                <button onClick={handleIdentify} disabled={identifying} className="btn-primary w-full flex items-center justify-center gap-2">
                  {identifying ? <><Loader size={15} className="animate-spin" /> Identifying plant...</> : <><Camera size={15} /> Identify Plant</>}
                </button>
              )}

              {/* Identification result */}
              {identified && (
                <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 space-y-2">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle size={16} className="text-emerald-600" />
                    <span className="text-sm font-semibold text-emerald-800">Plant Identified!</span>
                    {identified.isMock && (
                      <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full ml-auto">Demo mode</span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div><span className="text-stone-400">Name:</span> <span className="font-medium text-stone-700">{identified.name}</span></div>
                    <div><span className="text-stone-400">Confidence:</span> <span className="font-medium text-emerald-700">{identified.confidence}%</span></div>
                    <div><span className="text-stone-400">Species:</span> <span className="font-medium text-stone-700 italic">{identified.species}</span></div>
                    <div><span className="text-stone-400">Family:</span> <span className="font-medium text-stone-700">{identified.family}</span></div>
                  </div>
                  <p className="text-xs text-stone-500 mt-1">✏️ Form auto-filled below — review and edit before saving.</p>
                </div>
              )}

              {/* Show form for editing after identification */}
              {identified && <div className="text-xs text-stone-400 font-medium uppercase tracking-wide pt-2">Review & Edit Details</div>}
            </div>
          )}

          {/* FORM — shown in both modes (image mode shows after identify) */}
          {(mode === MODES.MANUAL || identified) && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-stone-600 mb-1 block">{t('addPlant.name')} *</label>
                  <input className="input" required value={form.name} placeholder={t('addPlant.namePlaceholder')} onChange={e => set('name', e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-medium text-stone-600 mb-1 block">{t('addPlant.species')} *</label>
                  <input className="input" required value={form.species} placeholder={t('addPlant.speciesPlaceholder')} onChange={e => set('species', e.target.value)} />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-stone-600 mb-1 block">💧 {t('addPlant.waterLevel')}: {form.waterLevel}%</label>
                <input type="range" min={0} max={100} value={form.waterLevel} onChange={e => set('waterLevel', e.target.value)} className="w-full accent-emerald-600" />
              </div>
              <div>
                <label className="text-xs font-medium text-stone-600 mb-1 block">☀️ {t('addPlant.sunlight')}: {form.sunlight}%</label>
                <input type="range" min={0} max={100} value={form.sunlight} onChange={e => set('sunlight', e.target.value)} className="w-full accent-amber-500" />
              </div>
              <div>
                <label className="text-xs font-medium text-stone-600 mb-1 block">{t('addPlant.imageUrl')}</label>
                <input className="input" value={form.imageUrl} placeholder="https://..." onChange={e => set('imageUrl', e.target.value)} />
              </div>
              <div>
                <label className="text-xs font-medium text-stone-600 mb-1 block">{t('addPlant.notes')}</label>
                <textarea className="input resize-none" rows={2} value={form.notes} placeholder={t('addPlant.notesPlaceholder')} onChange={e => set('notes', e.target.value)} />
              </div>
              {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2 flex items-center gap-2"><AlertCircle size={14} />{error}</p>}
              <div className="flex gap-2 pt-1">
                <button type="button" onClick={onClose} className="btn-secondary flex-1 text-stone-700">{t('common.cancel')}</button>
                <button type="submit" disabled={loading} className="btn-primary flex-1">
                  {loading ? t('common.loading') : t('common.save')}
                </button>
              </div>
            </form>
          )}

          {/* Image mode — show error before identification */}
          {mode === MODES.IMAGE && !identified && error && (
            <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2 flex items-center gap-2"><AlertCircle size={14} />{error}</p>
          )}
        </div>
      </div>
    </div>
  );
}
