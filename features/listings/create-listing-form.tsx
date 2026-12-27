"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/auth/auth-context";
import { useI18n } from "@/lib/i18n/context";
import { ListingCategory, ListingUnit } from "@/lib/types";
import { validateAndCompressImage } from "@/lib/media/compress";
import { uploadProducePhoto, createProduceListing } from "./listing-actions";
import { APP_CONFIG } from "@/lib/config";
import {
  Camera,
  UploadCloud,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

const CATEGORIES: { id: ListingCategory; labelKey: string; defaultUnit: ListingUnit }[] = [
  { id: "vegetables_greens", labelKey: "catVegetablesLabel", defaultUnit: "bunch" },
  { id: "peppers_spices", labelKey: "catPeppersLabel", defaultUnit: "bag" },
  { id: "tubers_roots", labelKey: "catTubersLabel", defaultUnit: "piece" },
  { id: "grains_staples", labelKey: "catGrainsLabel", defaultUnit: "bag" },
  { id: "fruits", labelKey: "catFruitsLabel", defaultUnit: "bunch" },
  { id: "poultry_eggs", labelKey: "catPoultryLabel", defaultUnit: "crate" },
  { id: "oils_fats", labelKey: "catOilsLabel", defaultUnit: "crate" },
  { id: "livestock_fish", labelKey: "catLivestockLabel", defaultUnit: "piece" },
];

export function CreateListingForm() {
  const router = useRouter();
  const { user, profile } = useAuth();
  const { t } = useI18n();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<ListingCategory>("vegetables_greens");
  const [unit, setUnit] = useState<ListingUnit>("crate");
  const [price, setPrice] = useState<string>("");
  const [seasonalPrice, setSeasonalPrice] = useState<string>("");
  const [seasonalMode, setSeasonalMode] = useState<"manual" | "fixed" | "percentage">("manual");
  const [seasonalAdjustmentPercent, setSeasonalAdjustmentPercent] = useState("");
  const [seasonStart, setSeasonStart] = useState("");
  const [seasonEnd, setSeasonEnd] = useState("");
  const [quantity, setQuantity] = useState<number>(10);
  const [description, setDescription] = useState("");

  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [compressedFile, setCompressedFile] = useState<File | null>(null);

  // Location state using centralized configuration
  const [locationName, setLocationName] = useState(profile?.areaName || APP_CONFIG.geo.defaultAreaName);
  const [lat, setLat] = useState<number>(profile?.lat || APP_CONFIG.geo.defaultLat);
  const [lng, setLng] = useState<number>(profile?.lng || APP_CONFIG.geo.defaultLng);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Auto-detect browser location once if available
  useEffect(() => {
    if (typeof window !== "undefined" && "geolocation" in navigator && !profile?.lat) {
      setIsDetectingLocation(true);
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLat(pos.coords.latitude);
          setLng(pos.coords.longitude);
          setLocationName("Your Current Farmland Location");
          setIsDetectingLocation(false);
        },
        () => {
          setIsDetectingLocation(false);
        },
        { timeout: 5000 }
      );
    }
  }, [profile]);

  // Handle category change
  const handleCategorySelect = (catId: ListingCategory) => {
    setCategory(catId);
    const meta = CATEGORIES.find((c) => c.id === catId);
    if (meta) {
      setUnit(meta.defaultUnit);
    }
  };

  // Handle Photo selection
  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const res = await validateAndCompressImage(file);
      setCompressedFile(res.file);
      setPhotoPreview(res.previewUrl);
    } catch (err: any) {
      setError(err.message || "Failed to process photo");
    }
  };

  // Submit Listing
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!user) {
      setError("Please sign in as a farmer to post produce");
      return;
    }

    const numPrice = parseFloat(price);
    if (!numPrice || numPrice <= 0) {
      setError("Please enter a valid price in Naira");
      return;
    }

    if (seasonalMode !== "manual") {
      const seasonalValue = seasonalMode === "fixed" ? seasonalPrice : seasonalAdjustmentPercent;
      if (!seasonalValue || !seasonStart || !seasonEnd) {
        setError("Enter the seasonal adjustment and both dates.");
        return;
      }
      if (seasonEnd < seasonStart) {
        setError("Season end must be on or after season start.");
        return;
      }
      if (seasonalMode === "fixed" && (Number(seasonalPrice) <= 0 || Number(seasonalPrice) > APP_CONFIG.orders.maxListingPriceNaira)) {
        setError("Enter a valid seasonal price in Naira."); return;
      }
      if (seasonalMode === "percentage" && (Number(seasonalAdjustmentPercent) < -90 || Number(seasonalAdjustmentPercent) > 500)) {
        setError("Seasonal percentage must be between -90% and 500%."); return;
      }
    }

    if (!compressedFile) {
      setError("Please provide a photograph of your fresh harvest");
      return;
    }

    setIsSubmitting(true);

    try {
      const photoId = await uploadProducePhoto(compressedFile);

      await createProduceListing(
        {
          title: title.trim(),
          category,
          unit,
          price: numPrice,
          ...(seasonalMode !== "manual" ? {
            ...(seasonalMode === "fixed" ? { seasonalPrice: Number(seasonalPrice) } : { seasonalAdjustmentPercent: Number(seasonalAdjustmentPercent) }),
            seasonStart,
            seasonEnd,
          } : {}),
          quantityAvailable: quantity,
          description:
            description.trim() ||
            `Freshly harvested produce from our farmland in ${locationName}. Top quality, handled with care.`,
          photoIds: [photoId],
          lat,
          lng,
          areaName: locationName,
        },
        user.$id,
        profile?.name || user.name || "Local Farmer"
      );

      router.push("/seller");
    } catch (err: any) {
      setError(err.message || "Failed to create listing. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 pt-6 pb-[calc(5.5rem+env(safe-area-inset-bottom))] sm:py-8">
      {/* Top Breadcrumb */}
      <div className="flex items-center gap-2 mb-6">
        <Link
          href="/seller"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t.backToDashboard}</span>
        </Link>
      </div>

      <div className="mb-6">
        <h1 className="font-serif text-3xl font-bold text-forest">{t.postFreshProduceTitle}</h1>
        <p className="text-sm text-charcoal-muted mt-1">
          {t.postFreshProduceDesc}
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Photo Upload Zone */}
        <div>
          <label className="block text-xs font-bold text-charcoal mb-2">
            {t.producePhotoLabel} <span className="text-terracotta">*</span>
          </label>
          <div className="relative border-2 border-dashed border-hairline rounded-xl p-4 bg-parchment-soft hover:bg-parchment-deep transition-all text-center">
            {photoPreview ? (
              <div className="relative w-full h-56 rounded-lg overflow-hidden border border-hairline bg-black/5">
                <Image
                  src={photoPreview}
                  alt="Produce preview"
                  fill
                  className="object-cover"
                />
                <label className="absolute bottom-3 right-3 px-3 py-1.5 bg-forest text-parchment text-xs font-semibold rounded-md shadow-subtle cursor-pointer hover:bg-forest-hover">
                  {t.changePhoto}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                </label>
              </div>
            ) : (
              <label className="cursor-pointer flex flex-col items-center justify-center py-8">
                <div className="w-14 h-14 rounded-full bg-forest-light text-forest flex items-center justify-center mb-3">
                  <Camera className="w-7 h-7" />
                </div>
                <p className="text-sm font-semibold text-charcoal">
                  {t.snapOrSelectPhoto}
                </p>
                <p className="text-xs text-charcoal-muted mt-1">
                  {t.photoHint}
                </p>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="block text-xs font-bold text-charcoal mb-1.5">
            {t.produceTitleLabel} <span className="text-terracotta">*</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.produceTitlePlaceholder}
            required
            className="w-full px-3.5 py-2.5 rounded-lg border border-hairline bg-white text-base sm:text-sm text-charcoal focus:border-forest focus:ring-1 focus:ring-forest outline-none transition-all"
          />
        </div>

        {/* Category Selector */}
        <div>
          <label className="block text-xs font-bold text-charcoal mb-2">
            {t.categoryLabel} <span className="text-terracotta">*</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategorySelect(cat.id)}
                className={`p-2.5 rounded-lg border text-xs font-medium text-left transition-all ${
                  category === cat.id
                    ? "border-forest bg-forest text-parchment font-semibold shadow-subtle"
                    : "border-hairline bg-white text-charcoal hover:bg-parchment-soft"
                }`}
              >
                {(t as any)[cat.labelKey]}
              </button>
            ))}
          </div>
        </div>

        {/* Price & Unit Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-1">
            <label className="block text-xs font-bold text-charcoal mb-1.5">
              {t.priceFullLabel} <span className="text-terracotta">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-sm font-bold text-charcoal-muted">
                ₦
              </span>
              <input
                type="number"
                min="100"
                step="50"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="4,500"
                required
                className="w-full pl-8 pr-3.5 py-2.5 rounded-lg border border-hairline bg-white text-base sm:text-sm text-charcoal focus:border-forest outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-charcoal mb-1.5">
              {t.sellingUnitLabel} <span className="text-terracotta">*</span>
            </label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value as ListingUnit)}
              className="w-full px-3 py-2.5 rounded-lg border border-hairline bg-white text-base sm:text-sm text-charcoal focus:border-forest outline-none transition-all capitalize"
            >
              <option value="crate">{t.perCrate}</option>
              <option value="bag">{t.perBag}</option>
              <option value="bunch">{t.perBunch}</option>
              <option value="kg">{t.perKg}</option>
              <option value="piece">{t.perPiece}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-charcoal mb-1.5">
              {t.qtyAvailableLabel} <span className="text-terracotta">*</span>
            </label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              required
              className="w-full px-3.5 py-2.5 rounded-lg border border-hairline bg-white text-base sm:text-sm text-charcoal focus:border-forest outline-none transition-all"
            />
          </div>
        </div>

        <fieldset className="rounded-xl border border-hairline bg-parchment-soft p-4 space-y-3">
          <legend className="px-1 text-xs font-bold text-forest">{t.priceUpdateMethod}</legend>
          <label className="block text-xs font-semibold text-charcoal">{t.pricingMethodLabel}
            <select value={seasonalMode} onChange={(e) => setSeasonalMode(e.target.value as typeof seasonalMode)} className="mt-1 w-full px-3 py-2 rounded-lg border border-hairline bg-white text-sm">
              <option value="manual">{t.pricingManual}</option>
              <option value="fixed">{t.pricingFixed}</option>
              <option value="percentage">{t.pricingPercentage}</option>
              <option value="market" disabled>{t.pricingMarketDisabled}</option>
            </select>
          </label>
          <p className="text-xs text-charcoal-muted">{t.pricingHelp}</p>
          {seasonalMode !== "manual" && <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="text-xs font-semibold text-charcoal">{seasonalMode === "fixed" ? t.seasonalPriceLabel : t.priceAdjustmentLabel}
              {seasonalMode === "fixed" ? <input type="number" min="1" step="50" value={seasonalPrice} onChange={(e) => setSeasonalPrice(e.target.value)} placeholder="e.g. 5,000" className="mt-1 w-full px-3 py-2 rounded-lg border border-hairline bg-white text-sm" /> : <input type="number" min="-90" max="500" step="1" value={seasonalAdjustmentPercent} onChange={(e) => setSeasonalAdjustmentPercent(e.target.value)} placeholder="e.g. 15 or -10" className="mt-1 w-full px-3 py-2 rounded-lg border border-hairline bg-white text-sm" />}
            </label>
            <label className="text-xs font-semibold text-charcoal">{t.startsLabel}
              <input type="date" value={seasonStart} onChange={(e) => setSeasonStart(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg border border-hairline bg-white text-sm" />
            </label>
            <label className="text-xs font-semibold text-charcoal">{t.endsLabel}
              <input type="date" value={seasonEnd} onChange={(e) => setSeasonEnd(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg border border-hairline bg-white text-sm" />
            </label>
          </div>}
        </fieldset>

        {/* Farm Location Picker */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-bold text-charcoal">
              {t.farmLocationLabel}
            </label>
            {isDetectingLocation && (
              <span className="text-[11px] text-forest animate-pulse">
                {t.detectingGps}
              </span>
            )}
          </div>

          <div className="relative">
            <MapPin className="w-4 h-4 text-forest absolute left-3 top-3" />
            <input
              type="text"
              value={locationName}
              onChange={(e) => setLocationName(e.target.value)}
              placeholder={t.farmLocationPlaceholder}
              required
              className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-hairline bg-white text-base sm:text-sm text-charcoal focus:border-forest outline-none transition-all"
            />
          </div>

          {/* Quick Area presets */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            <span className="text-[11px] text-charcoal-muted self-center">{t.quickPick}:</span>
            {APP_CONFIG.geo.locations.slice(0, 4).map((area) => (
              <button
                key={area.name}
                type="button"
                onClick={() => {
                  setLocationName(area.name);
                  setLat(area.lat);
                  setLng(area.lng);
                }}
                className={`text-[11px] px-2.5 py-1 rounded-full border transition-colors ${
                  locationName === area.name
                    ? "bg-forest-light border-forest text-forest font-semibold"
                    : "bg-white border-hairline text-charcoal-muted hover:text-charcoal"
                }`}
              >
                {area.name.split(",")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-bold text-charcoal mb-1.5">
            {t.descriptionNotesLabel}
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={t.descriptionNotesPlaceholder}
            className="w-full p-3 rounded-lg border border-hairline bg-white text-base sm:text-sm text-charcoal focus:border-forest outline-none transition-all"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 rounded-xl bg-forest hover:bg-forest-hover text-parchment font-semibold text-base transition-all shadow-subtle flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {isSubmitting ? (
            <span>{t.publishingProduce}</span>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-ochre" />
              <span>{t.publishProduce}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
