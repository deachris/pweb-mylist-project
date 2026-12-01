import { NextFunction, Request, Response } from 'express';
import { CATEGORIES, Category, ItemInput, STATUSES, Status } from '../types/item';

const MAX_PROGRESS = 100000;

export function validateItem(req: Request, res: Response, next: NextFunction) {
    const { title, category, status, genre, rating, progress, total } = req.body ?? {};

    if (!title || !category || !status || !genre) {
        res.status(400).json({ message: 'Title, category, genre, dan status wajib diisi.' });
        return;
    }
    if (!CATEGORIES.includes(category as Category)) {
        res.status(400).json({ message: `Category harus salah satu dari: ${CATEGORIES.join(', ')}.` });
        return;
    }
    if (!STATUSES.includes(status as Status)) {
        res.status(400).json({ message: `Status harus salah satu dari: ${STATUSES.join(', ')}.` });
        return;
    }

    const isFilm = category === 'Film';
    const progressValue = isFilm ? 0 : Number(progress ?? 0);
    const totalValue = isFilm || total === undefined || total === null || total === '' ? null : Number(total);

    if (!Number.isInteger(progressValue) || progressValue < 0 || progressValue > MAX_PROGRESS) {
        res.status(400).json({ message: `Progress harus bilangan bulat antara 0 dan ${MAX_PROGRESS}.` });
        return;
    }
    if (totalValue !== null && (!Number.isInteger(totalValue) || totalValue < 1 || totalValue > MAX_PROGRESS)) {
        res.status(400).json({ message: `Total harus bilangan bulat antara 1 dan ${MAX_PROGRESS}.` });
        return;
    }
    if (totalValue !== null && progressValue > totalValue) {
        res.status(400).json({ message: 'Progress tidak boleh lebih besar dari total.' });
        return;
    }

    const input: ItemInput = {
        title: String(title).trim(),
        category,
        genre: String(genre).trim(),
        rating: rating ? String(rating) : '',
        progress: progressValue,
        total: totalValue,
        status
    };
    req.body = input;
    next();
}