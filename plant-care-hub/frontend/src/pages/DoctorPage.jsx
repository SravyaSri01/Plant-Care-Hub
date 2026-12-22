import React, { useState, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Upload, Stethoscope, AlertCircle, Loader, X, ImageIcon } from 'lucide-react';
import axios from 'axios';

export default function DoctorPage() {
  const { t, i18n } = useTranslation();
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef();

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    setImage(file); setPreview(URL.createObjectURL(file)); setResult(null); setError('');
  };

  const onDrop = useCallback((e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }, []);

  const diagnose = async () => {
    if (!image) { setError(t('doctor.uploadFirst')); return; }
    setLoading(true); setError('');
    try {
      // 1. Get the token from localStorage
      // Make sure the key matches whatever you used during login (usually 'token' or 'user')
      const token = localStorage.getItem('token'); 

      const formData = new FormData();
      formData.append('image', image);
      formData.append('lang', i18n.language);

      // 2. Add the Authorization header to the request
      const res = await axios.post('/api/diagnose', formData, { 
        headers: { 
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}` // This is the crucial line
        } 
      });

      setResult(res.data.data);
    } catch (e) { 
      setError(e.response?.data?.message || e.message); 
    } finally { 
      setLoading(false); 
    }
  };

  const clear = () => { setImage(null); setPreview(''); setResult(null); setError(''); };
  const confColor = result ? result.confidencePercent >= 80 ? 'text-emerald-300' : result.confidencePercent >= 60 ? 'text-amber-300' : 'text-red-300' : '';
  const confBarColor = result ? result.confidencePercent >= 80 ? 'bg-emerald-500' : result.confidencePercent >= 60 ? 'bg-amber-400' : 'bg-red-400' : '';

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-white/15 backdrop-blur-sm rounded-2xl mb-4 border border-white/20">
          <Stethoscope size={26} className="text-white" />
        </div>
        <h1 className="font-display text-3xl font-bold text-white drop-shadow">{t('doctor.title')}</h1>
        <p className="text-white/60 mt-2 text-sm">{t('doctor.subtitle')}</p>
      </div>

      {/* Dropzone */}
      <div
        onDrop={onDrop}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onClick={() => !preview && inputRef.current.click()}
        className={`relative border-2 border-dashed rounded-2xl transition-all duration-200 cursor-pointer ${dragging ? 'border-emerald-400 bg-emerald-500/10' : 'border-white/25 hover:border-white/40 hover:bg-white/5'} ${preview ? 'cursor-default' : ''}`}
      >
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={e => handleFile(e.target.files[0])} />
        {preview ? (
          <div className="relative">
            <img src={preview} alt="Plant" className="w-full max-h-72 object-contain rounded-2xl" />
            <button onClick={e => { e.stopPropagation(); clear(); }}
              className="absolute top-3 right-3 bg-white/90 shadow rounded-full p-1.5 hover:bg-red-50 transition-colors">
              <X size={16} className="text-stone-500" />
            </button>
          </div>
        ) : (
          <div className="py-16 flex flex-col items-center gap-3">
            <div className="bg-white/10 p-4 rounded-2xl border border-white/15"><Upload size={28} className="text-white/70" /></div>
            <div className="text-center">
              <p className="font-medium text-white/80">{t('doctor.dropzone')}</p>
              <p className="text-sm text-white/50 mt-1">{t('doctor.orClick')}</p>
              <p className="text-xs text-white/30 mt-2">{t('doctor.supported')}</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-3">
        {!preview && (
          <button onClick={() => inputRef.current.click()} className="btn-secondary flex items-center gap-2 flex-1">
            <ImageIcon size={16} />{t('doctor.selectImage')}
          </button>
        )}
        <button onClick={diagnose} disabled={!image || loading} className="btn-primary flex items-center gap-2 flex-1">
          {loading ? <><Loader size={16} className="animate-spin" />{t('doctor.diagnosing')}</> : <><Stethoscope size={16} />{t('doctor.diagnose')}</>}
        </button>
      </div>

      {error && <div className="flex items-center gap-2 card border-red-400/20 text-red-200 text-sm"><AlertCircle size={16} />{error}</div>}

      {result && (
        <div className="card animate-slide-up space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs text-white/50 uppercase tracking-wide mb-1">{t('doctor.disease')}</p>
              <h2 className="font-display text-2xl font-bold text-white drop-shadow">{result.diseaseName}</h2>
              {result.source && <p className="text-xs text-white/40 mt-1">{result.source}</p>}
            </div>
            <div className="text-right">
              <p className="text-xs text-white/50 mb-1">{t('doctor.confidence')}</p>
              <span className={`text-3xl font-display font-bold ${confColor}`}>{result.confidencePercent}%</span>
            </div>
          </div>
          <div className="bg-white/15 rounded-full h-2">
            <div className={`h-2 rounded-full transition-all duration-700 ${confBarColor}`} style={{ width: `${result.confidencePercent}%` }} />
          </div>
          <div>
            <p className="text-xs text-white/50 uppercase tracking-wide mb-3">{t('doctor.treatment')}</p>
            <ul className="space-y-2">
              {result.treatments.map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-white/80">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300 font-bold text-xs flex-shrink-0 mt-0.5">{i+1}</div>
                  {step}
                </li>
              ))}
            </ul>
          </div>
          {result.isMock && (
            <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-400/20 rounded-xl px-4 py-2.5 text-xs text-amber-200">
              <AlertCircle size={14} />{t('doctor.mockNote')}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
